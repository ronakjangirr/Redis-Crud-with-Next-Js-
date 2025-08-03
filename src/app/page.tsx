import Image from "next/image";
import AddUser from "../components/addUser/AddUser";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <AddUser />
    </div>
  );
}
