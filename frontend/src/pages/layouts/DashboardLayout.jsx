import React from "react";
import SideMenu from "./SideMenu";
import DashboardPage from "../dashboard/DashboardPage";
import StudentsPage from "../student/StudentsPage";

const DashboardLayout = () => {
  return (
    <>
        <div className="flex justify-center">
            <div className="">
              <SideMenu />
            </div>
            <div className="p-5 w-300">
                <StudentsPage />
            </div>
        </div>
    </>
  );
};

export default DashboardLayout;
