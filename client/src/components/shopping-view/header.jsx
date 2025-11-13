import { Link2, LogOut, Menu, Palette, ShoppingCart, UserRound } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { useDispatch, useSelector } from "react-redux";
import { shoppingHeaderMenuItems } from "@/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { logoutUser } from "@/store/admin/auth-slice";
import { UserCartWrapper } from "./cart-wrapper";
import { useEffect, useState } from "react";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

const MenuItems = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  function handleNavigate(getCuurentMenuItem) {
    sessionStorage.removeItem('filters');
    const currentFilter = getCuurentMenuItem.id !== 'home' && getCuurentMenuItem.id !== 'products'
    && getCuurentMenuItem.id !== 'search'
    ? {
      category : [getCuurentMenuItem.id]
    } : null

    sessionStorage.setItem('filters', JSON.stringify(currentFilter))

    location.pathname.includes('listing') && currentFilter !== null ? 
    setSearchParams(new URLSearchParams(`?category=${getCuurentMenuItem.id}`)) :
    navigate(getCuurentMenuItem.path)
  } 
  return (
    <nav className=" flex flex-col mb-3 lg:mb-0 lg:items-center gap-6 lg:flex-row">
      {shoppingHeaderMenuItems.map((menuItem) => (
        <Label onClick={()=>handleNavigate(menuItem)}
          className="text-[17px] font-medium cursor-pointer"
          key={menuItem.id}
        >
          {menuItem.label}
        </Label>
      ))}
    </nav>
  );
};

const HeaderRightContent = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [openCartSheet, setOpenCartSheet] = useState(false);
  const {cartItems} = useSelector(state => state.shopCart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
  };   

  const handleLogin = () => {
    navigate('/auth/login');
  };

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      dispatch(fetchCartItems(user?.id));
    }
  }, [dispatch, isAuthenticated, user?.id]);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center">
        <Button 
          onClick={handleLogin}
          className="btn text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
        >
          Login
        </Button>
      </div>
    );
  }

  // If user is authenticated, show cart and avatar
  return (
    <div className="flex lg:items-center lg:flex-row flex-col gap-5">
      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <button
          onClick={() => setOpenCartSheet(true)}
          variant="outline"
          size="icon"
          className="relative"
        >
          <ShoppingCart className="h-[32px] w-[32px]" />
          <span className="absolute top-[-9px] right-[-5px] font-bold text-sm">
            {cartItems?.items?.length || 0}
          </span>
          <span className="sr-only">User cart</span>
        </button>
        <UserCartWrapper 
          setOpenCartSheet={setOpenCartSheet} 
          cartItems={cartItems && cartItems.items && cartItems.items.length > 0 ? cartItems.items : []}
        />
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar>
            <AvatarFallback
              className="bg-black text-white text-sm font-extrabold p-2.5 pt-1.5 pb-1.5 items-center w-6 h-6 cursor-pointer"
              style={{ borderRadius: "50%" }}
            >
              {user?.userName[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="right"
          className="w-56 p-2 mr-2 mt-2 flex flex-col gap-1 bg-white"
          style={{
            boxShadow: "0 5px 10px rgba(0, 0, 0, 0.3)",
            borderRadius: "8px",
            border: "none",
          }}
        >
          <DropdownMenuLabel>Logged in as {user?.userName}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => navigate("/shop/account")}
            className="flex items-center hover:bg-cyan-100"
          >
            <UserRound className="mr-2 h-4 w-4" /> Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <hr className="opacity-40" />
          <DropdownMenuItem
            onClick={handleLogout}
            className="flex items-center"
          >
            <LogOut className="mr-2 h-4 w-4 " />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export const ShoppingHeader = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-background">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <Link to="/shop" className="flex items-center gap-2">
          <Palette className="h-6 w-6" />
          <span className="font-bold text-2xl">SkyArt</span>
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle header menu</span>
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full bg-white max-w-xs p-4">
            <MenuItems />
            <HeaderRightContent/>
          </SheetContent>
        </Sheet>
        <div className="hidden lg:block">
          <MenuItems />
        </div>
        <div className="hidden lg:block">
          <HeaderRightContent/>
        </div>
      </div>
    </header>
  );
};