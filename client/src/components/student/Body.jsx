import React, { useEffect, useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import Calendar from "react-calendar";
import EngineeringIcon from "@mui/icons-material/Engineering";
import BoyIcon from "@mui/icons-material/Boy";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import "react-calendar/dist/Calendar.css";
import ShowNotice from "../notices/ShowNotice";
import { useSelector } from "react-redux";
import ReplyIcon from "@mui/icons-material/Reply";
import Notice from "../notices/Notice";
const Body = () => {
  const [open, setOpen] = useState(false);
  const [openNotice, setOpenNotice] = useState({});
  const notices = useSelector((state) => state.admin.notices.result);
  const testResult = useSelector((state) => state.student.testResult.result);
  const attendance = useSelector((state) => state.student.attendance.result);
  const user = JSON.parse(localStorage.getItem("user"));
  const subjects = useSelector((state) => state.admin.subjects.result);
  var totalAttendance = 0;
  console.log(attendance);

  attendance?.map((att) => (totalAttendance += att.attended));

  const [value, onChange] = useState(new Date());

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5 h-full">
        <div className="flex text-gray-400 items-center space-x-2">
          <HomeIcon />
          <h1>Dashboard</h1>
        </div>
        <div className="flex flex-col mr-5 space-y-6 overflow-y-auto pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white h-32 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-around px-4">
              <div className="flex flex-col">
                <h1 className="text-gray-500 font-semibold">Subjects</h1>
                <h2 className="text-3xl font-bold text-gray-700">{subjects?.length}</h2>
              </div>
              <EngineeringIcon
                className="text-blue-500 bg-blue-100 rounded-full p-2"
                sx={{ fontSize: 60 }}
              />
            </div>
            <div className="bg-white h-32 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-around px-4">
              <div className="flex flex-col">
                <h1 className="text-gray-500 font-semibold">Test</h1>
                <h2 className="text-3xl font-bold text-gray-700">{testResult?.length}</h2>
              </div>
              <BoyIcon
                className="text-orange-500 bg-orange-100 rounded-full p-2"
                sx={{ fontSize: 60 }}
              />
            </div>
            <div className="bg-white h-32 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-around px-4">
              <div className="flex flex-col">
                <h1 className="text-gray-500 font-semibold">Attendance</h1>
                <h2 className="text-3xl font-bold text-gray-700">{totalAttendance}</h2>
              </div>
              <SupervisorAccountIcon
                className="text-green-500 bg-green-100 rounded-full p-2"
                sx={{ fontSize: 60 }}
              />
            </div>
            <div className="bg-white h-32 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-around px-4">
              <div className="flex flex-col">
                <h1 className="text-gray-500 font-semibold">Year</h1>
                <h2 className="text-3xl font-bold text-gray-700">{user.result.year}</h2>
              </div>
              <MenuBookIcon
                className="text-purple-500 bg-purple-100 rounded-full p-2"
                sx={{ fontSize: 60 }}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white h-80 rounded-xl shadow-sm p-4 flex justify-center items-start">
              <Calendar onChange={onChange} value={value} className="border-none" />
            </div>
            <div className="bg-white h-80 rounded-xl shadow-sm flex flex-col pt-4 lg:col-span-2">
              <div className="flex px-4 items-center justify-between border-b pb-2">
                {open && (
                  <ReplyIcon
                    onClick={() => setOpen(false)}
                    className="cursor-pointer text-gray-500 hover:text-gray-800"
                  />
                )}
                <h1 className="font-bold text-xl w-full text-center text-gray-700">
                  Notices
                </h1>
              </div>
              <div className="mx-5 mt-4 space-y-3 overflow-y-auto h-60 scrollbar-thin scrollbar-thumb-gray-300">
                {!open ? (
                  notices?.map((notice, idx) => (
                    <div
                      onClick={() => {
                        setOpen(true);
                        setOpenNotice(notice);
                      }}
                      className="">
                      <Notice idx={idx} notice={notice} notFor="faculty" />
                    </div>
                  ))
                ) : (
                  <ShowNotice notice={openNotice} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
