import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getNotice } from "../../redux/actions/adminActions";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Body from "./Body";

const FacultyHome = () => {
  const dispatch = useDispatch();
  useEffect(() => {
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

export default FacultyHome;
