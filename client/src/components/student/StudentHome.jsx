import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getNotice } from "../../redux/actions/adminActions";
import {
  getAttendance,
  getSubject,
  getTestResult,
} from "../../redux/actions/studentActions";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Body from "./Body";

const StudentHome = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getSubject(user.result.department, user.result.year));
    dispatch(
      getTestResult(
        user.result.department,
        user.result.year,
        user.result.section
      )
    );
    dispatch(
      getAttendance(
        user.result.department,
        user.result.year,
        user.result.section
      )
    );
    dispatch(getNotice());
  }, [dispatch]);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#f4f6fa] overflow-hidden">
      <Header />
      <div className="flex flex-[0.95] mt-4">
        <Sidebar />
        <Body />
      </div>
    </div>
  );
};

export default StudentHome;
