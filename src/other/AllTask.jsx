import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const AllTask = () => {
  const [userData,setUserData] = useContext(AuthContext);

  

  
  

  return (
    <div className="bg-[#1C1C1C] p-5 mt-3 rounded   ">
        <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
          <h2 className="w-1/5">Employee Name</h2>
          <h3 className="w-1/5">New Task </h3>
          <h5 className="w-1/5">Active</h5>
          <h5 className="w-1/5">Completed</h5>
          <h5 className="w-1/5">Failed</h5>
        </div>
  <div className="">
        {userData.employees.map((elem , idx) => {
        return <div  key={idx}className="border-red-400 border-2 mb-2 py-2 px-4 flex justify-between rounded">
          <h2 className="w-1/5"> {elem.firstName}</h2>
          <h3 className="w-1/5">{elem.taskCounts.newTask} </h3>
          <h5 className="w-1/5">{elem.taskCounts.active}</h5>
          <h5 className="w-1/5">{elem.taskCounts.completed}</h5>
          <h5 className="w-1/5">{elem.taskCounts.failed}</h5>
          
        </div>
      })}
  </div>
    </div>
  );
};

export default AllTask;
