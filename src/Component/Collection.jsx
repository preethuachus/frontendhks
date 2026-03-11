import React from "react";

const schedule = [
  {
    service: "Recycling Services",
    date: "15 Mar 2026",
    time: "9:00 AM - 12:00 PM",
    location: "Ward 25, 26"
  },
  {
    service: "Organic Waste",
    date: "16 Mar 2026",
    time: "8:30 AM - 11:30 AM",
    location: "Ward 27"
  },
  {
    service: "Commercial Waste",
    date: "17 Mar 2026",
    time: "10:00 AM - 2:00 PM",
    location: "Ward 28"
  },
  {
    service: "E-Waste Management",
    date: "18 Mar 2026",
    time: "9:00 AM - 1:00 PM",
    location: "Ward 25"
  },
  {
    service: "Biomedical Waste",
    date: "19 Mar 2026",
    time: "7:30 AM - 10:30 AM",
    location: "Ward 26"
  },
  {
    service: "Awareness Programs",
    date: "20 Mar 2026",
    time: "3:00 PM - 5:00 PM",
    location: "Community Hall"
  },
 {
    service: "Recycling Services",
    date: "21 Mar 2026",
    time: "9:00 AM - 12:00 PM",
    location: "Ward 27, 28,29"
  },
  ,
  {
    service: "Organic Waste",
    date: "22 Mar 2026",
    time: "8:30 AM - 11:30 AM",
    location: "Ward 27,28,29"
  },
  ,
  {
    service: "E-Waste Management",
    date: "23 Mar 2026",
    time: "9:00 AM - 1:00 PM",
    location: "Ward 02,03"
  },
  ,
  {
    service: "Biomedical Waste",
    date: "24 Mar 2026",
    time: "7:30 AM - 10:30 AM",
    location: "Ward 30,31,1,2",
  },
    {
    service: "Commercial Waste",
    date: "25 Mar 2026",
    time: "10:00 AM - 2:00 PM",
    location: "Ward 30,31,1,2"
  },
  {
    service: "Recycling Services",
    date: "26 Mar 2026",
    time: "9:00 AM - 12:00 PM",
    location: "Ward 32, 33"
  },
  {
    service: "Organic Waste",
    date: "27 Mar 2026",
    time: "8:30 AM - 11:30 AM",
    location: "Ward 34,35"
  },
    {
    service: "Awareness Programs",
    date: "28 Mar 2026",
    time: "3:00 PM - 5:00 PM",
    location: "Community Hall"
  },
   
];

export default function ScheduleTable() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 mt-25">Waste Collection Schedule</h2>

      <table className="w-full border border-gray-300">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="p-2">Service</th>
            <th className="p-2">Date</th>
            <th className="p-2">Time</th>
            <th className="p-2">Location</th>
          </tr>
        </thead>

        <tbody>
          {schedule.map((item, index) => (
            <tr key={index} className="text-center border-t">
              <td className="p-2">{item.service}</td>
              <td className="p-2">{item.date}</td>
              <td className="p-2">{item.time}</td>
              <td className="p-2">{item.location}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}