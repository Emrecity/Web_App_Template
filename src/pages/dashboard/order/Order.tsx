import { useOutletContext } from "react-router-dom";

function useDarkTheme() {
  return useOutletContext<[boolean]>();
}

const Order = () => {
  const [darktheme] = useDarkTheme();
  return (
    <div className="bg-slate-50 dark:bg-slate-700 px-2 py-5 rounded-md">
      {" "}
      <div className={darktheme ? "glass-bg" : ""}>Order</div>
    </div>
  );
};

export default Order;
