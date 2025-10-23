import React from 'react';
import QuickStats from './QuickStats';
import FilterSection from './FilterSection';

const Controls = (props) => {
  return (
    <>
      <QuickStats 
        tasksLeft={props.tasksLeft}
        highPriorityTasks={props.highPriorityTasks}
        overdueTasks={props.overdueTasks}
        completedTasks={props.totalTasks - props.tasksLeft}
      />
      <FilterSection {...props} />
    </>
  );
};

export default Controls;