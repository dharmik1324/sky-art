import { logoutUser } from "@/store/admin/auth-slice";
import { FaStream } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { Button } from "../ui/button";

export const AdminHeader = ({setOpen}) => {
    const dispatch = useDispatch();
    const handleLogout = () => {
        dispatch(logoutUser());
    };
    return (
        <header className="header flex items-center justify-between px-4 py-3 bg-background border-b">
            <Button onClick={()=> setOpen(true)} className="lg:hidden sm:block">
                <FaStream style={{fontSize: '28px'}}/>
                <span className="sr-only">Toggle Menu</span>
            </Button>
            <div className="logout flex flex-1 justify-end ">
                <Button onClick={handleLogout} className="btn gap-2 shadow"><LuLogOut style={{marginBlock: '5px',fontSize:'30px'}}/>Logout</Button>
            </div>
        </header>
    )
}