"use client";
import AddCardModal from "../modalcontrol/AddCardModal";
import { Turbine } from "@/data/Fleetdata";
import FilterModal from "../modalcontrol/FilterModal";

const Dashboard = ({
  onCreateCard,
  counts,
  search,
  onSearchChange,
  statusArray,
  statusToggle,
  priorityArray,
  priorityToggle,
}: {
  onCreateCard: (card: Turbine) => void;
  counts: {
    open: number;
    inProgress: number;
    resolved: number;
  };
  search: string;
  onSearchChange: (text: string) => void;
  statusArray: Turbine["status"][];
  statusToggle: (text: Turbine["status"]) => void;
  priorityArray: Turbine["priority"][];
  priorityToggle: (text: Turbine["priority"]) => void;
}) => {
  return (
    <div className="w-full border rounded-md p-4 mb-10 md:mb-20">
      <div className="flex flex-col justify-around gap-6 md:gap-12 md:ml-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex gap-4">
            <div>Log Book</div>
          </div>
          {/* A signed in user's name will appear here instead of 'technician' */}
          <h1>Welcome, Technician <span className="sr-only">- Issue board</span></h1>
          <div className="flex items-center ">
            <label className="flex w-full items-center md:w-auto">
              <span className="pr-2">Search:</span>
              <input
                type="search"
                placeholder="Search"
                className="min-w-0 flex-1 border-b text-center outline-none focus:border-b-2"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span
              className={`w-2 h-2 flex items-center bg-red-500 border-0 rounded-2xl shadow-red-500 shadow-[0_0_10px_2px]`}
            ></span>
            <div>Open: {counts.open}</div>

            <span className="w-2 h-2 flex items-center bg-yellow-500 border-0 rounded-2xl shadow-yellow-500 shadow-[0_0_10px_2px]"></span>
            <div>In Progress: {counts.inProgress} </div>

            <span className="w-2 h-2 flex items-center bg-green-500 border-0 rounded-2xl shadow-green-500 shadow-[0_0_10px_2px]"></span>
            <div>Resolved: {counts.resolved} </div>
          </div>

          <div className="flex flex-col items-center ">
            <div className="flex items-center gap-4 sm:mr-10 sm:gap-8">
              <FilterModal
                statusArray={statusArray}
                statusToggle={statusToggle}
                priorityArray={priorityArray}
                priorityToggle={priorityToggle}
              />
              <AddCardModal onCreateCard={onCreateCard} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
