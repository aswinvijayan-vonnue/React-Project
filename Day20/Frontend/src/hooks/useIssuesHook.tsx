import { useState, useEffect } from "react";
import { getAllIssues } from "../api/issueApi";
import type { IssueDataType } from "../components/issueCard/issueCardContainer";

const useIssues = () => {
  const [data, setData] = useState<IssueDataType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>();
  useEffect(() => {
    const controller = new AbortController();
    async function fetchIssues() {
      setError(null);
      setIsLoading(true);
      try {
        const res = await getAllIssues(controller.signal);
        setData(res);
      } catch (err) {
        if (err instanceof Error) {
          if (err.name === "AbortError") return;
          else setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchIssues();
    return () => controller.abort();
  }, []);

  const addOrUpdateissue = (newIssue: IssueDataType, isUpdate: boolean) => {
    setData((prevData) =>
      isUpdate
        ? prevData.map((item) => (item.id === newIssue.id ? newIssue : item))
        : [...prevData, newIssue],
    );
  };
  return { data, error, isLoading, addOrUpdateissue };
};

export default useIssues;
