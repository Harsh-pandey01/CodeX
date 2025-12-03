import React from "react";

function Dashboard() {
  return (
    <div>
      <div className="px-3 md:px-10">
        <div>
          <h1 className="font-grot">Welcome back ||</h1>

          <div>
            <h1 className="mt-10 font-semibold text-textSec">
              Recent Problems Solved{" "}
            </h1>
            <div className="grid grid-cols-1 gap-10 mt-2.5">
              <div className="h-fit px-10 py-10 bg-primary/50 border border-border rounded-md">
                <h1 className="text-lg font-robo leading-0 ">
                  Title : Sum on digits of a Number .
                </h1>
                <p className="mt-4 text-textSec font-grot text-sm tracking-tight leading-tight">
                  Description : We are given a number and we have to find the
                  sum of all the digits of the number .
                </p>
                <p className="mt-5 text-xl font-grot text-text">Code Snippet</p>
                <p className="text-sm text-textSec font-grot leading-tight tracking-tight"></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
