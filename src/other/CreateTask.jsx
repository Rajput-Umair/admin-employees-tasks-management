import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import Select from "react-select";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);
  const [taskTitle, setTaskTitle] = useState("");
  const [date, setDate] = useState("");
  const [asignTo, setAsignTo] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [getName, setGetName] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const task = {
      title: taskTitle,
      date,
      asignTo,
      category,
      description,
      active: true,
      newTask: true,
      completed: false,
      failed: false,
    };

    if (!userData || !userData.employees) return;

    const updatedEmployees = userData.employees.map((employee) => {
      if (employee.firstName === asignTo) {
        const tasks = [...(employee.tasks || []), task];

        const taskCounts = {
          newTask: tasks.filter((t) => t.newTask).length,
          active: tasks.filter((t) => t.active).length,
          completed: tasks.filter((t) => t.completed).length,
          failed: tasks.filter((t) => t.failed).length,
        };
        console.log(taskCounts, "taskCounts");

        return { ...employee, tasks, taskCounts };
      }
      return employee;
    });

    const updatedUserData = {
      ...userData,
      employees: updatedEmployees,
    };

    // ✅ Update state and localStorage
    setUserData(updatedUserData);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  useEffect(() => {
    let nameDropDown = [];
    if (userData) {
      userData.employees.map((names) => {
        const nameValues = {
          id: names.id,
          value: names.firstName,
        };

        nameDropDown.push(nameValues);
      });
      setGetName(nameDropDown);
    }
  }, [userData]); // Run only when userData changes

  return (
    <div className="p-5 bg-[#1C1C1C] mt-7 rounded">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap w-full justify-between"
      >
        <div className="w-1/2 flex flex-col gap-3">
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="text-sm py-1 mb-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]"
              type="text"
              placeholder="Make a UI design"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 mb-1 rounded outline-none bg-transparent border-[1px]"
              type="date"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Assign to</h3>

            <input
              value={asignTo}
              onChange={(e) => setAsignTo(e.target.value)}
              className="text-sm py-1 mb-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]"
              type="text"
              placeholder="Employee name"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-sm py-1 px-2 mb-1 w-4/5 rounded outline-none bg-transparent border-[1px]"
              type="text"
              placeholder="design, dev, rtc"
            />
          </div>
        </div>

        <div className="w-2/5 flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-44 py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400"
            rows="10"
          ></textarea>
          <button className="bg-emerald-500 py-3 px-5 hover:bg-emerald-600 rounded text-sm mt-4 w-full">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
