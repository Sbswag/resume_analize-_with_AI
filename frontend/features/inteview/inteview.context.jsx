import { useState } from "react";
import { InterviewContext } from "./interview.context.value";

export const InterviewProvider = ({ children }) => {
  const [report, setReport] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <InterviewContext.Provider
      value={{
        report,
        setReport,
        reports,
        setReports,
        loading,
        setLoading,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
};