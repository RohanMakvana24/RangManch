import { useEffect } from "react"; // 1. Import useEffect
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useDispatch, useSelector } from "react-redux";
import { CheckUserVerifyAsynkThunk } from "../../features/auth/authSlice";

const Layout = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  useEffect(() => {
    // 2. Define the logic you want to run
    const runEveryFiveSeconds = async () => {
      console.log("Syncing system data... [5s Interval]");
      const result = await dispatch(CheckUserVerifyAsynkThunk(user.id));
      console.log(result);
    };
    const intervalId = setInterval(runEveryFiveSeconds, 5000);
    return () => clearInterval(intervalId);
  }, [dispatch, user]); // Dependency on dispatch is best practice

  return (
    <div className="bg-[#05070a] text-white overflow-x-hidden font-sans">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
