"use client";
import { useEffect, useRef, type SubmitEvent, useState } from "react";
import { Turbine } from "@/data/Fleetdata";
import FadeIn from "../animationbank/FadeIn";

export const CreateCard = ({
  onClose,
  onCreateCard,
}: {
  onClose: () => void;
  onCreateCard: (card: Turbine) => void;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [inputInvalid, setInputInvalid] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const now = new Date().toISOString();
    const cardProps = {
      id: crypto.randomUUID(),
      title: String(form.get("title")).trim(),
      equipment: String(form.get("equipment")).trim(),
      priority: form.get("priority") as Turbine["priority"],
      type: form.get("type") as Turbine["type"],
      status: form.get("status") as Turbine["status"],
      notes: String(form.get("notes")).trim(),
      createdAt: now,
      updatedAt: now,
    };

    for (const key of Object.keys(cardProps)) {
      if (cardProps[key] === "" && key !== "notes") {
        setInputInvalid(key);
        return;
      }
    }

    onCreateCard(cardProps);
    closeDialog();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="create-card-heading"
      className="m-auto bg-fairwindblue/90 text-white rounded-xl p-6 border border-accent shadow-[0_0_8px] shadow-accent backdrop:bg-black/50"
    >
      <div className="flex flex-col items-center">
        <form onSubmit={handleSubmit} noValidate>
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-5 w-6 h-6 flex items-center justify-center cursor-pointer rounded-full outline-none focus-visible:ring-2 group"
            onClick={closeDialog}
          >
            <span className="bg-red-500 group-hover:shadow-[0_0_10px] group-hover:shadow-red-500 rounded-full w-3 h-3 transition-all duration-300 ease-in-out">
            </span>
          </button>

          <div className="flex flex-col justify-center items-center mb-6">
            <h1 id="create-card-heading" className="text-2xl  font-bold">
              Create Card
            </h1>
            <div className="mx-auto border-b w-18"></div>
          </div>

          <div className="flex flex-col items-start gap-6 sm:gap-12">
            <div className="flex flex-col items-center gap-2">
              <label htmlFor="title">
                <div className="flex gap-2 ">
                  Title:
                  <input
                    className="min-w-0 border-b focus:border-b-2 text-center outline-none"
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Example: WT-000"
                    required
                    aria-describedby="titleAlert"
                    aria-invalid={inputInvalid === "title"}
                    onChange={() => setInputInvalid("")}
                  />
                </div>
              </label>

              {inputInvalid === "title" && (
                <FadeIn>
                  <p 
                    className="fade ml-2 text-sm font-semibold text-yellow-300"
                    id="titleAlert"
                    role="alert"
                    >
                    Error: Enter a turbine number, Example: WT-037
                  </p>
                </FadeIn>
              )}
            </div>

            <div className="flex flex-col gap-2 ">
              <label htmlFor="equipment">
                <div className="flex gap-2">
                  Equipment:
                  <input
                    className="min-w-0 border-b focus:border-b-2 text-center outline-none "
                    type="text"
                    id="equipment"
                    name="equipment"
                    placeholder="Enter issue summary"
                    maxLength={30}
                    required
                    aria-describedby="equipmentAlert"
                    aria-invalid={inputInvalid === "equipment"}
                    onChange={() => setInputInvalid("")}
                  />
                </div>
              </label>
              {inputInvalid === "equipment" && (
                <FadeIn>
                  <p 
                    className="fade ml-2 text-sm font-semibold text-yellow-300 "
                    id="equipmentAlert"
                    role="alert"
                    >
                    Error: Enter brief issue detail, Example: Loose bolts on blade 3
                  </p>
                </FadeIn>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <div>
                <label htmlFor="priority">
                  <div className="flex gap-2">
                    Priority:
                    <select
                      id="priority"
                      name="priority"
                      required
                      aria-describedby="priorityAlert"
                      aria-invalid={inputInvalid === "priority"}
                      defaultValue=""
                      className="border-b text-center outline-none focus-visible:ring-2"
                      onChange={() => setInputInvalid("")}
                    >
                      <option value="">Select priority</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </label>
                {inputInvalid === "priority" && (
                  <FadeIn>
                    <p 
                    className="fade mt-2 text-sm font-semibold text-yellow-300 "
                    id="priorityAlert"
                    role="alert"
                    >
                     Error: Please select a priority
                    </p>
                  </FadeIn>
                )}
              </div>

              <div>
                <label htmlFor="type">
                  <div className="flex gap-2">
                    Type:
                    <select
                      id="type"
                      name="type"
                      required
                      aria-describedby="typeAlert"
                      aria-invalid={inputInvalid === "type"}
                      defaultValue=""
                      className="border-b text-center outline-none focus-visible:ring-2"
                      onChange={() => setInputInvalid("")}
                    >
                      <option value="">Select Type</option>
                      <option value="mechanical">Mechanical</option>
                      <option value="electrical">Electrical</option>
                      <option value="hydraulic">Hydraulic</option>
                    </select>
                  </div>
                </label>
                {inputInvalid === "type" && (
                  <FadeIn>
                    <p 
                    className="fade mt-2 text-sm font-semibold text-yellow-300 "
                    id="typeAlert"
                    role="alert"
                    >
                     Error: Please select a type
                    </p>
                  </FadeIn>
                )}
              </div>

              <div>
                <label htmlFor="status">
                  <div className="flex gap-2">
                    Status:
                    <select
                      id="status"
                      name="status"
                      required
                      aria-describedby="statusAlert"
                      aria-invalid={inputInvalid === "status"}
                      defaultValue=""
                      className="border-b text-center outline-none focus-visible:ring-2"
                      onChange={() => setInputInvalid("")}
                    >
                      <option value="">Select status</option>
                      <option value="open">Open</option>
                      <option value="in progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                </label>
                {inputInvalid === "status" && (
                  <FadeIn>
                    <p 
                    className="fade mt-2 text-sm font-semibold text-yellow-300 "
                    id="statusAlert"
                    role="alert"
                    >
                      Error: Please select a status
                    </p>
                  </FadeIn>
                )}
              </div>
            </div>

            <div className="mx-auto w-full">
              <label htmlFor="notes" className=" gap-2 text-center">
                <div className="flex flex-col gap-2">
                  Notes: (max 300 characters)
                  <textarea
                    name="notes"
                    id="notes"
                    maxLength={300}
                    className="border rounded-md focus-visible:ring-2  text-center outline-none w-full h-20"
                    placeholder="Enter detail"
                  />
                </div>
              </label>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              aria-label="Submit"
              className="mx-auto w-1/2 sm:w-1/4 p-2 border rounded-md mt-4 hover:bg-white hover:text-fairwindblue transition-colors duration-500 outline-none focus-visible:ring-2"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};
