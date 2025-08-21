import React, { useState, useEffect } from 'react';
import axios from 'axios';


export const ScheduleSlot = () => {

  const [staff, setStaff] = useState("Dr obaid");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [slotMin, setSlotMin] = useState(10);
  const [schedules, setSchedules] = useState([]);

  const staffMembers = ["Dr Ram", "Dr Priya", "Dr John", "Dr Meera"];

  const timeToMinutes = (time) => {
    const [h, m] = time.split(":");
    return parseInt(h) * 60 + parseInt(m);
  };

  const minutesToTime = (mins) => {
    let hours = Math.floor(mins / 60);
    let minutes = mins % 60;
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${ampm}`;
  };


  const generateSlots = async () => {
    if (!date || !startTime || !endTime) return;

    let start = timeToMinutes(startTime);
    let end = timeToMinutes(endTime);
    let slots = [];

    for (let t = start; t + parseInt(slotMin) <= end; t += parseInt(slotMin)) {
      slots.push(`${minutesToTime(t)} to ${minutesToTime(t + parseInt(slotMin))}`);
    }

    const newSchedule = {
      date,
      staff,
      startTime: minutesToTime(start),
      endTime: minutesToTime(end),
      slotMin,
      slots,
    };

    const res = await axios.post("http://localhost:5000/api/schedules", newSchedule);
    setSchedules([...schedules, res.data]);

  
    setDate("");
    setStartTime("");
    setEndTime("");
  };


  const fetchSchedules = async () => {
    const res = await axios.get("http://localhost:5000/api/schedules");
    setSchedules(res.data);
  };

  
  const deleteSchedule = async (id) => {
    await axios.delete(`http://localhost:5000/api/schedules/${id}`);
    setSchedules(schedules.filter((sch) => sch.id !== id));
  };

  useEffect(() => {
    fetchSchedules();
  }, []);







  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h2 className="text-lg font-semibold mb-4">Create Schedule</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
          <select
  value={staff}
  onChange={(e) => setStaff(e.target.value)}
  className="border rounded p-2"
>
  <option value="">Select Staff</option>
  {staffMembers.map((name, idx) => (
    <option key={idx} value={name}>
      {name}
    </option>
  ))}
</select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded p-2"
          />
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="border rounded p-2"
          />
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="border rounded p-2"
          />
          <input
            type="number"
            value={slotMin}
            onChange={(e) => setSlotMin(e.target.value)}
            className="border rounded p-2"
            placeholder="Slot Minutes"
          />
          <button
            onClick={generateSlots}
            className="text-black px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      <div>
        {schedules.map((sch) => (
          <div
            key={sch.id}
            className="border rounded-lg overflow-hidden mb-4 shadow"
          >
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border px-3 py-2">Date</th>
                  <th className="border px-3 py-2">Staff</th>
                  <th className="border px-3 py-2">Schedule Start</th>
                  <th className="border px-3 py-2">Schedule End</th>
                  <th className="border px-3 py-2">Slots (min)</th>
                  <th className="border px-3 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border px-3 py-2">{sch.date}</td>
                  <td className="border px-3 py-2">{sch.staff}</td>
                  <td className="border px-3 py-2">{sch.startTime}</td>
                  <td className="border px-3 py-2">{sch.endTime}</td>
                  <td className="border px-3 py-2">{sch.slotMin}</td>
                  <td className="border px-3 py-2 flex gap-2">
                    <button
                      onClick={() => deleteSchedule(sch.id)}
                      className="text-red-500"
                    >
                      delete🗑️
                    </button>
                  </td>
                </tr>
                <tr>
                  <td colSpan="6" className="p-3">
                    <div className="flex flex-wrap gap-2">
                      {sch.slots.map((s, i) => (
                        <div
                          key={i}
                          className="bg-gray-100 px-3 py-1 rounded shadow"
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

