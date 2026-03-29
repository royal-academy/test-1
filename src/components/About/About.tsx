const About = () => {
  return (
    <main className="bg-amber-50 dark:bg-fuchsia-300 min-h-screen flex">
      {/* ===================== INSTITUTE COPY ===================== */}
      <div className="w-1/2 border-r border-dashed border-gray-400 p-6 text-[10px]">
        <p className="text-xs mb-2">Institute Copy</p>

        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10">
            {/* SVG LOGO */}
            <svg viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r="21"
                fill="#fff"
                stroke="#c00"
                strokeWidth="2.5"
              />
              <circle
                cx="22"
                cy="22"
                r="16"
                fill="#fff"
                stroke="#c00"
                strokeWidth="1"
              />
            </svg>
          </div>

          <div className="flex-1">
            <h2 className="font-bold text-sm">
              Dhaka Mohanagar Mohila College
            </h2>
            <p className="text-xs">Dhaka</p>
          </div>

          <img src="/img/QR.jpeg" alt="QR" className="w-12 h-12" />
        </div>

        {/* Title */}
        <h3 className="font-bold border-b pb-1 mb-3">Money Receipt</h3>

        {/* Student Info */}
        <table className="w-full mb-3">
          <tbody>
            <tr>
              <td>Student ID</td>
              <td>:</td>
              <td>23502003538</td>
            </tr>
            <tr>
              <td>Name</td>
              <td>:</td>
              <td>SHAFAQAT TAIYABA NISHAT</td>
            </tr>
            <tr>
              <td>Class</td>
              <td>:</td>
              <td>Honours-CSE</td>
            </tr>
          </tbody>
        </table>

        {/* Fee Table */}
        <table className="w-full border text-[10px]">
          <thead className="bg-gray-700 text-white">
            <tr>
              <th className="border p-1 text-left">Fee Head</th>
              <th className="border p-1 text-right">Payable</th>
              <th className="border p-1 text-right">Paid</th>
              <th className="border p-1 text-right">Due</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-1">February</td>
              <td className="border p-1 text-right">900</td>
              <td className="border p-1 text-right">900</td>
              <td className="border p-1 text-right">0</td>
            </tr>
            <tr>
              <td className="border p-1 font-bold">Total</td>
              <td className="border p-1 text-right font-bold">4500</td>
              <td className="border p-1 text-right font-bold">4500</td>
              <td className="border p-1 text-right font-bold">0</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <div className="mt-6 flex justify-between items-end">
          <div>
            <p>Invoice: 260115114524155055</p>
            <p>Date: 15-01-2026</p>
          </div>

          <div className="text-center">
            <p className="mb-6">No signature required</p>
            <div className="border-t border-dashed w-24 mx-auto">Signature</div>
          </div>
        </div>
      </div>

      {/* ===================== STUDENT COPY ===================== */}
      <div className="w-1/2 p-6 text-[10px]">
        <p className="text-xs mb-2">Student Copy</p>

        {/* You can duplicate same layout here */}
        <h3 className="font-bold border-b pb-1 mb-3">Money Receipt</h3>

        <p>Same content as left side...</p>
      </div>
    </main>
  );
};

export default About;
