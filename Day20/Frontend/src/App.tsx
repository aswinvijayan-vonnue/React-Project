import { Routes, Route } from "react-router-dom";
import { useState, useMemo } from "react";
import type { PriorityType } from "./components/layouts/mainBody/mainBody";
import type { SortType } from "./types/types";
import { filterIssue, sortIssue } from "./utils/filterIssue";
import { MainBody } from "./components/layouts/mainBody/mainBody";
import LoginPage from "./pages/Authentication/loginPage";
import SignUpPage from "./pages/Authentication/signupPage";
import ProfilePage from "./pages/profilePage";
import NotFoundPage from "./pages/notFoundPage";
import IssueDetails from "./pages/issueDetailPage";
import AppLayout from "./components/layouts/appLayout/AppLayout";
import type { IssueType } from "./types/types";
import useIssues from "./hooks/useIssuesHook";
import useDebounce from "./hooks/useDebounceHook";

import ProjectSession from "./components/projectCard/projectCardContainer";
import { IssueCardContainer } from "./components/issueCard/issueCardContainer";
import ProtctedRoute from "./components/protectedRoute/protctedRoute";
function App() {
  const [statusFilter, setStatusFilter] = useState<IssueType[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<PriorityType[]>([]);
  const [sortBy, setSortBy] = useState<SortType>("DUE");
  const [searchVal, setSearchVal] = useState("");
  const debouncedSearchVal = useDebounce(searchVal);
  const { data, isLoading, error, addOrUpdateissue } = useIssues();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const field = e.currentTarget.getAttribute("name");
    if (field === "status") setStatusFilter([]);
    else if (field === "priority") setPriorityFilter([]);
  };
  const filteredData = useMemo(() => {
    return filterIssue(
      {
        ...(statusFilter.length > 0 && { status: statusFilter }),
        ...(priorityFilter.length > 0 && { priority: priorityFilter }),
        ...(debouncedSearchVal.length > 0 && {
          searchData: debouncedSearchVal,
        }),
      },
      data,
    );
  }, [statusFilter, priorityFilter, debouncedSearchVal, data]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const checked = e.target.checked;
    if (name === "status") {
      const value = e.target.value as IssueType;
      setStatusFilter((prev) => {
        const updated = checked
          ? [...prev, value]
          : prev.filter((val) => val !== value);
        return updated;
      });
    } else if (name === "priority") {
      const value = e.target.value as PriorityType;
      setPriorityFilter((prev) => {
        const updated = checked
          ? [...prev, value]
          : prev.filter((val) => val !== value);
        return updated;
      });
    }
  };
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as SortType);
  };

  const updatedData = useMemo(() => {
    return sortIssue(sortBy, filteredData);
  }, [sortBy, filteredData]);
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error:{error}</div>;
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/signup" element={<SignUpPage />}></Route>
        <Route element={<ProtctedRoute />}>
          <Route path="/profile" element={<ProfilePage />}></Route>
        </Route>
        <Route path="/details/:issueId" element={<IssueDetails />}></Route>
        <Route path="/" element={<AppLayout />}>
          <Route
            path="/"
            element={
              <MainBody
                handleChange={handleChange}
                handleClick={handleClick}
                statusFilter={statusFilter}
                priorityFilter={priorityFilter}
              />
            }
          >
            <Route index element={<ProjectSession />}></Route>
            <Route
              path="/issues"
              element={
                <IssueCardContainer
                  issues={updatedData}
                  handleSelect={handleSelect}
                  handleSubmit={handleSubmit}
                  setSearchVal={setSearchVal}
                  handleCreate={addOrUpdateissue}
                />
              }
            ></Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />}></Route>
      </Routes>
    </>
  );
}

export default App;
