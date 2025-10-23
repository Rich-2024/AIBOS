import { useState, useCallback } from 'react';

export const useDragAndDrop = (tasks, setTasks) => {
  const [dragOverId, setDragOverId] = useState(null);

  const handleDragStart = useCallback((e, id) => {
    e.dataTransfer.setData('text/plain', id.toString());
    e.currentTarget.classList.add('dragging');
  }, []);

  const handleDragOver = useCallback((e, id) => {
    e.preventDefault();
    setDragOverId(id);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragOverId(null);
  }, []);

  const handleDrop = useCallback((e, targetId) => {
    e.preventDefault();
    const sourceId = e.dataTransfer.getData('text/plain');
    
    if (sourceId !== targetId) {
      const sourceIndex = tasks.findIndex(task => task.id.toString() === sourceId);
      const targetIndex = tasks.findIndex(task => task.id.toString() === targetId);
      
      if (sourceIndex !== -1 && targetIndex !== -1) {
        const newTasks = [...tasks];
        const [movedTask] = newTasks.splice(sourceIndex, 1);
        newTasks.splice(targetIndex, 0, movedTask);
        setTasks(newTasks);
      }
    }
    
    setDragOverId(null);
    e.currentTarget.classList.remove('drag-over');
  }, [tasks, setTasks]);

  const handleDragEnd = useCallback((e) => {
    e.currentTarget.classList.remove('dragging');
    setDragOverId(null);
  }, []);

  return {
    dragOverId,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleDragEnd
  };
};