import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";

const STAGES = ["applied", "screening", "interview", "offer", "rejected"];

export default function ApplicationBoard() {
  const queryClient = useQueryClient();

  const { data: applications, isLoading } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      // Fetch all applications (might need a new endpoint or filter by user if auth implemented)
      // For now, let's assume this endpoint returns all applications flat list
      // We might need to adjust backend to allow getting all apps without jobId
      const res = await fetch("/api/applications?all=true");
      // If backend doesn't support 'all', this might fail. 
      // Checking backend routes/applications.js -> it filters by jobId from query.
      // I'll need to update backend to allow optional jobId or just return all if no jobId.
      return res.json();
    }
  });

  const updateStageMutation = useMutation({
    mutationFn: async ({ id, stage }) => {
      await fetch(`/api/applications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    }
  });

  // Local state for optimistic updates could be complex, relying on React Query refetch for now or simple local state
  const [columns, setColumns] = useState({});

  useEffect(() => {
    if (applications) {
      const cols = STAGES.reduce((acc, stage) => {
        acc[stage] = applications.filter(app => app.stage === stage) || [];
        return acc;
      }, {});
      setColumns(cols);
    }
  }, [applications]);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const { source, destination } = result;
    const sourceStage = source.droppableId;
    const destStage = destination.droppableId;

    if (sourceStage === destStage && source.index === destination.index) return;

    // Optimistic UI Update
    const sourceList = Array.from(columns[sourceStage]);
    const [movedApp] = sourceList.splice(source.index, 1);
    const destList = Array.from(columns[destStage]);
    destList.splice(destination.index, 0, movedApp);

    setColumns({
      ...columns,
      [sourceStage]: sourceList,
      [destStage]: destList
    });

    // API Call
    updateStageMutation.mutate({ id: movedApp._id, stage: destStage });
  };

  if (isLoading) return <div className="p-8">Loading board...</div>;

  return (
    <div className="h-[calc(100vh-8rem)] overflow-x-auto">
      <h1 className="text-2xl font-bold mb-6 px-4">Application Board</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 px-4 min-w-max pb-4">
          {STAGES.map(stage => (
            <Droppable droppableId={stage} key={stage}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="w-80 bg-gray-100 rounded-xl p-4 flex flex-col gap-4 h-full min-h-[500px]"
                >
                  <div className="font-semibold text-gray-500 uppercase text-xs tracking-wider mb-2 flex justify-between">
                    {stage}
                    <span className="bg-gray-200 text-gray-700 rounded-full px-2 py-0.5 text-[10px]">{columns[stage]?.length || 0}</span>
                  </div>

                  {columns[stage]?.map((app, index) => (
                    <Draggable key={app._id} draggableId={app._id} index={index}>
                      {(provided, snapshot) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`bg-white shadow-sm border-gray-200 hover:shadow-md transition-shadow ${snapshot.isDragging ? "shadow-lg scale-105" : ""}`}
                        >
                          <CardContent className="p-4">
                            <h3 className="font-medium text-sm">{app.candidateName || `Candidate ${app._id.substr(-4)}`}</h3>
                            <p className="text-xs text-gray-500 mt-1">Applied {new Date(app.createdAt || Date.now()).toLocaleDateString()}</p>
                          </CardContent>
                        </Card>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
