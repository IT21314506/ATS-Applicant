//import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useState } from "react";

const stages = ["Applied", "Screen", "Interview", "Offer", "Hired", "Rejected"];

export default function ApplicationBoard({ applications }) {
  const [data, setData] = useState(
    stages.reduce((acc, stage) => {
      acc[stage] = applications.filter(app => app.stage === stage);
      return acc;
    }, {})
  );

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const { source, destination } = result;

    const sourceStage = source.droppableId;
    const destStage = destination.droppableId;

    const moved = data[sourceStage][source.index];
    const newSource = Array.from(data[sourceStage]);
    newSource.splice(source.index, 1);

    const newDest = Array.from(data[destStage]);
    newDest.splice(destination.index, 0, moved);

    setData({
      ...data,
      [sourceStage]: newSource,
      [destStage]: newDest,
    });

    // TODO: Update backend with new stage
    fetch(`/api/applications/${moved._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: destStage }),
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 p-6 overflow-x-auto">
        {stages.map(stage => (
          <Droppable droppableId={stage} key={stage}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="w-64 bg-gray-100 p-4 rounded"
              >
                <h2 className="font-bold mb-2">{stage}</h2>
                {data[stage].map((app, index) => (
                  <Draggable key={app._id} draggableId={app._id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="border p-2 mb-2 bg-white rounded"
                      >
                        {app.candidateName}
                      </div>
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
  );
}
