import React from "react";
import Header from "../../other/Header";
import CreateTask from "../../other/CreateTask";
import AllTask from "../../other/AllTask";

const AdminDashboard = ({data,logout}) => {
  
  return (
    <div className="h-screen w-full  p-7">
      <Header data={data} logout={logout} />
      <CreateTask/>
      <AllTask/>

     
    </div>
  );
};

export default AdminDashboard;
