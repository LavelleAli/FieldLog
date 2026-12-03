"use client";
import { Turbine } from "@/data/Fleetdata";
import { useRef } from "react";

const FilterModal = ({
  statusArray,
  statusToggle,
  priorityArray,
  priorityToggle,
}: {
  statusArray: Turbine["status"][];
  statusToggle: (text: Turbine["status"]) => void;
  priorityArray: Turbine["priority"][];
  priorityToggle: (text: Turbine["priority"])=> void;
}) => {


  const dialogRef = useRef<HTMLDialogElement>(null);

  function modalTrigger() {
    dialogRef.current.showModal();
  }
  function modalTriggerClose() {
    dialogRef.current.close();
  }

  return (
    <>
      <button
        type="button"
        className={`w-14 h-8   rounded-sm text-lg hover:text-fairwindblue  hover:bg-white transition-all duration-500`}
        onClick={modalTrigger}
      >
        Filter
      </button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-md bg-black/70 border border-accent/80 backdrop:bg-black/50"
      >
        <div className="flex justify-end p-3">
          <button
            type="button"
            aria-label="Close"
            onClick={modalTriggerClose}
            className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer group"
          >
            <span className="bg-red-500 rounded-full w-3 h-3 group-hover:shadow-[0_0_10px] group-hover:shadow-red-500 transition-all duration-300 ease-in-out "></span>
          </button>
        </div>
        <form className="flex flex-wrap justify-center items-start gap-8 px-6 pb-8 text-white text-sm sm:gap-12">
          <div className="flex flex-col gap-2 font-semibold">
            Status
            <div className="w-6 border-b ml-2 -mt-2 "></div>
            <div className="flex flex-col ">
              <label htmlFor="open" className="flex items-center gap-2">
                Open:
                <input
                  type="checkbox"
                  id="open"
                  name="open"
                  checked={statusArray.includes("open")}
                  value={"open"}
                  onChange={() => statusToggle("open")}
                />
              </label>
            </div>
            <div>
              <label htmlFor="in-progress" className="flex items-center gap-2">
                In Progress:
                <input
                  type="checkbox"
                  id="in-progress"
                  name="in progress"
                  checked={statusArray.includes("in progress")}
                  value={"in progress"}
                  onChange={() => statusToggle("in progress")}
                />
              </label>
            </div>
            <div>
              <label htmlFor="resolved" className="flex items-center gap-2">
                Resolved:
                <input
                  type="checkbox"
                  id="resolved"
                  name="resolved"
                  checked={statusArray.includes("resolved")}
                  value={"resolved"}
                  onChange={() => statusToggle("resolved")}
                />
              </label>
            </div>
          </div>
          <div className="flex flex-col gap-2 font-semibold">
            Priority
            <div className="w-6 border-b ml-2 -mt-2 "></div>
            <div className="flex flex-col ">
              <label htmlFor="low" className="flex items-center gap-2">
                Low:
                <input
                  type="checkbox"
                  id="low"
                  name="low"
                  checked={priorityArray.includes("low")}
                  value={"low"}
                  onChange={() => priorityToggle("low")}
                />
              </label>
            </div>
            <div>
              <label htmlFor="medium" className="flex items-center gap-2">
                Medium:
                <input
                  type="checkbox"
                  id="medium"
                  name="medium"
                  checked={priorityArray.includes("medium")}
                  value={"medium"}
                  onChange={() => priorityToggle("medium")}
                />
              </label>
            </div>
            <div>
              <label htmlFor="high" className="flex items-center gap-2">
                High:
                <input
                  type="checkbox"
                  id="high"
                  name="high"
                  checked={priorityArray.includes("high")}
                  value={"high"}
                  onChange={() => priorityToggle("high")}
                />
              </label>
            </div>
          </div>
          <div className="flex flex-col gap-2 font-semibold">
            Date
            <div className="w-6 border-b ml-1 -mt-2 "></div>
            <div className="flex flex-col ">
              <label htmlFor="month">
                <input type="date" name="month" />
              </label>
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
};

export default FilterModal;
