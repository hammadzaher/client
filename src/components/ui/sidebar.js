"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { PanelLeftIcon } from "lucide-react";
import { useIsMobile } from "./use-mobile";
import { Button } from "./button";
import { Input } from "./input";
import { Separator } from "./separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./sheet";
import { Skeleton } from "./skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
import "../../styles/sidebar.css";

// Simple cn function for combining class names
function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

// Constants
const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

// Context
const SidebarContext = React.createContext(null);

// Hook
function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

// Provider Component
function SidebarProvider(props) {
  const {
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
    ...otherProps
  } = props;

  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp !== undefined ? openProp : _open;
  
  const setOpen = React.useCallback((value) => {
    const openState = typeof value === "function" ? value(open) : value;
    if (setOpenProp) {
      setOpenProp(openState);
    }
    _setOpen(openState);
  }, [open, setOpenProp]);

  const toggleSidebar = React.useCallback(() => {
    setOpen((prev) => !prev);
  }, [setOpen]);

  const openState = isMobile ? openMobile : open;
  const setOpenState = isMobile ? setOpenMobile : setOpen;

  React.useEffect(() => {
    if (isMobile) {
      setOpenMobile(false);
    }
  }, [isMobile]);

  const value = React.useMemo(() => ({
    open: openState,
    setOpen: setOpenState,
    toggleSidebar,
    isMobile,
  }), [openState, setOpenState, toggleSidebar, isMobile]);

  return React.createElement(
    SidebarContext.Provider,
    { value },
    children
  );
}

// Main Sidebar Component
function Sidebar(props) {
  const {
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
    ...otherProps
  } = props;

  return React.createElement(
    "div",
    {
      "data-sidebar": "wrapper",
      "data-slot": "sidebar-wrapper",
      className: cn("sidebar-wrapper", className),
      style: {
        "--sidebar-width": SIDEBAR_WIDTH,
        "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
        ...props.style,
      },
    "data-variant": variant,
    "data-side": side,
      "data-collapsible": collapsible,
      ...otherProps,
    },
    React.createElement("div", {
    "data-slot": "sidebar-gap",
      className: "sidebar-gap",
    }),
    React.createElement("div", {
    "data-slot": "sidebar-container",
      className: cn("sidebar-container", className),
      "data-side": side,
      "data-variant": variant,
      "data-collapsible": collapsible,
      ...otherProps,
    },
      React.createElement("div", {
    "data-sidebar": "sidebar",
    "data-slot": "sidebar-inner",
        className: "sidebar-inner"
      }, children)
    )
  );
}

// Sidebar Trigger Component
function SidebarTrigger(props) {
  const { className, onClick, ...otherProps } = props;
  const { toggleSidebar } = useSidebar();
  
  return React.createElement(Button, {
    "data-sidebar": "trigger",
    "data-slot": "sidebar-trigger",
    variant: "ghost",
    size: "icon",
    className: cn("sidebar-trigger", className),
    onClick: (event) => {
      if (onClick) {
        onClick(event);
      }
      toggleSidebar();
    },
    ...otherProps,
  },
    React.createElement(PanelLeftIcon, null),
    React.createElement("span", {
    className: "sr-only"
    }, "Toggle Sidebar")
  );
}

// Sidebar Rail Component
function SidebarRail(props) {
  const { className, ...otherProps } = props;
  const { toggleSidebar } = useSidebar();
  
  return React.createElement("button", {
    "data-sidebar": "rail",
    "data-slot": "sidebar-rail",
    "aria-label": "Toggle Sidebar",
    tabIndex: -1,
    onClick: toggleSidebar,
    title: "Toggle Sidebar",
    className: cn("sidebar-rail", className),
    ...otherProps,
  });
}

// Sidebar Inset Component
function SidebarInset(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("main", {
    "data-sidebar": "inset",
    "data-slot": "sidebar-inset",
    className: cn("sidebar-inset", className),
    ...otherProps,
  });
}

// Sidebar Input Component
function SidebarInput(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement(Input, {
    "data-sidebar": "input",
    "data-slot": "sidebar-input",
    className: cn("sidebar-input", className),
    ...otherProps,
  });
}

// Sidebar Header Component
function SidebarHeader(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("div", {
    "data-sidebar": "header",
    "data-slot": "sidebar-header",
    className: cn("sidebar-header", className),
    ...otherProps,
  });
}

// Sidebar Footer Component
function SidebarFooter(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("div", {
    "data-sidebar": "footer",
    "data-slot": "sidebar-footer",
    className: cn("sidebar-footer", className),
    ...otherProps,
  });
}

// Sidebar Separator Component
function SidebarSeparator(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement(Separator, {
    "data-sidebar": "separator",
    "data-slot": "sidebar-separator",
    className: cn("sidebar-separator", className),
    ...otherProps,
  });
}

// Sidebar Content Component
function SidebarContent(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("div", {
    "data-sidebar": "content",
    "data-slot": "sidebar-content",
    className: cn("sidebar-content", className),
    ...otherProps,
  });
}

// Sidebar Group Component
function SidebarGroup(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("div", {
    "data-sidebar": "group",
    "data-slot": "sidebar-group",
    className: cn("sidebar-group", className),
    ...otherProps,
  });
}

// Sidebar Group Label Component
function SidebarGroupLabel(props) {
  const { asChild = false, className, ...otherProps } = props;
  const Comp = asChild ? Slot : "div";
  
  return React.createElement(Comp, {
    "data-sidebar": "group-label",
    "data-slot": "sidebar-group-label",
    className: cn("sidebar-group-label", className),
    ...otherProps,
  });
}

// Sidebar Group Action Component
function SidebarGroupAction(props) {
  const { asChild = false, className, ...otherProps } = props;
  const Comp = asChild ? Slot : "button";
  
  return React.createElement(Comp, {
    "data-sidebar": "group-action",
    "data-slot": "sidebar-group-action",
    className: cn("sidebar-group-action", className),
    ...otherProps,
  });
}

// Sidebar Group Content Component
function SidebarGroupContent(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("div", {
    "data-sidebar": "group-content",
    "data-slot": "sidebar-group-content",
    className: cn("sidebar-group-content", className),
    ...otherProps,
  });
}

// Sidebar Menu Component
function SidebarMenu(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("ul", {
    "data-sidebar": "menu",
    "data-slot": "sidebar-menu",
    className: cn("sidebar-menu", className),
    ...otherProps,
  });
}

// Sidebar Menu Button Component
function SidebarMenuButton(props) {
  const {
  asChild = false,
    size = "md",
  isActive = false,
  tooltip,
  className,
    ...otherProps
  } = props;

  const Comp = asChild ? Slot : "button";
  const { isMobile } = useSidebar();

  const button = React.createElement(Comp, {
    "data-slot": "sidebar-menu-button",
    "data-sidebar": "menu-button",
    "data-size": size,
    "data-active": isActive,
    className: cn("sidebar-menu-button", className),
    ...otherProps,
  });

  if (!tooltip) {
    return button;
  }

  return React.createElement(TooltipProvider, null,
    React.createElement(Tooltip, null,
      React.createElement(TooltipTrigger, { asChild: true }, button),
      React.createElement(TooltipContent, {
    side: "right",
    align: "center",
        hidden: !isMobile,
        className: "hidden md:flex",
      }, tooltip)
    )
  );
}

// Sidebar Menu Action Component
function SidebarMenuAction(props) {
  const { asChild = false, showOnHover = false, className, ...otherProps } = props;
  const Comp = asChild ? Slot : "button";
  
  return React.createElement(Comp, {
    "data-sidebar": "menu-action",
    "data-slot": "sidebar-menu-action",
    className: cn("sidebar-menu-action", className),
    ...otherProps,
  });
}

// Sidebar Menu Badge Component
function SidebarMenuBadge(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("div", {
    "data-sidebar": "menu-badge",
    "data-slot": "sidebar-menu-badge",
    className: cn("sidebar-menu-badge", className),
    ...otherProps,
  });
}

// Sidebar Menu Item Component
function SidebarMenuItem(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("li", {
    "data-sidebar": "menu-item",
    "data-slot": "sidebar-menu-item",
    className: cn("sidebar-menu-item", className),
    ...otherProps,
  });
}

// Sidebar Menu Sub Component
function SidebarMenuSub(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("ul", {
    "data-sidebar": "menu-sub",
    "data-slot": "sidebar-menu-sub",
    className: cn("sidebar-menu-sub", className),
    ...otherProps,
  });
}

// Sidebar Menu Sub Item Component
function SidebarMenuSubItem(props) {
  const { className, ...otherProps } = props;
  
  return React.createElement("li", {
    "data-sidebar": "menu-sub-item",
    "data-slot": "sidebar-menu-sub-item",
    className: cn("sidebar-menu-sub-item", className),
    ...otherProps,
  });
}

// Sidebar Menu Sub Button Component
function SidebarMenuSubButton(props) {
  const {
  asChild = false,
  size = "md",
  isActive = false,
  className,
    ...otherProps
  } = props;

  const Comp = asChild ? Slot : "a";
  
  return React.createElement(Comp, {
    "data-slot": "sidebar-menu-sub-button",
    "data-sidebar": "menu-sub-button",
    "data-size": size,
    "data-active": isActive,
    className: cn("sidebar-menu-sub-button", className),
    ...otherProps,
  });
}

// Export all components
export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarInput,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};