import { adminSidebarMenuItems } from "@/config";
import { Fragment } from "react";
import { LuChartNoAxesCombined } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet.jsx'
import { ChartNoAxesCombined } from "lucide-react";
export const MenuItems = ({setOpen}) => {
  const navigate = useNavigate();
  return (
    <ul className="mt-8 flex-col flex gap-2">
      {adminSidebarMenuItems.map((menuItem) => {
        return (
          <li
            key={menuItem.id}
            onClick={() => {navigate(menuItem.path) 
              setOpen ? setOpen(false) : null
            }}
            className="menus flex items-center cursor-pointer gap-2 rounded-md px-3 py-2"
            style={{alignItems: 'start'}}
          >
            {<menuItem.icon style={{fontSize: '30px'}}/>}
            <span className="text-2xl font-medium" >{menuItem.label}</span>
          </li>
        );
      })}
    </ul>
  );
};

export const AdminSideBar = ({open, setOpen}) => {
  const navigate = useNavigate();
  return (
    <Fragment>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64">
          <div className="flex flex-col h-full bg-white" style={{zIndex: '1'}}>
            <SheetHeader className="border-b">
              <SheetTitle className="flex gap-2 mt-5 mb-4">
                <ChartNoAxesCombined size={30} fontWeight={700}/>
                <h1 className="text-2xl font-extrabold">Admin Panel</h1>
              </SheetTitle>
            </SheetHeader>
            <MenuItems setOpen={setOpen}/>
          </div>
        </SheetContent>
      </Sheet>
      <aside className="hidden w-64 flex-col border-r bg-background p-6 lg:flex">
        <div
          onClick={() => navigate("/admin/dashboard")}
          className="flex cursor-pointer items-center gap-2"
        >
          <LuChartNoAxesCombined style={{ fontSize: "35px" }} />
          <h1 className="font-bold text-2xl" style={{ marginTop: "10px" }}>
            Admin Panel
          </h1>
        </div>
        <MenuItems />
      </aside>
    </Fragment>
  );
};
