import React from "react";

const LazyFetchTask = React.lazy(()=>import("../pages/fetch-task/fetch-task"));
const LazyAddTask = React.lazy(()=>import("../pages/add-task/form/form"));

export {LazyFetchTask,LazyAddTask}
