import { Fragment, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link } from "@tanstack/react-router";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

const ITEMS_TO_DISPLAY = 3;

export function BreadcrumbContent() {
  const [open, setOpen] = useState(false);

  const breadcrumbRoutes: {
    name: string;
    path: string;
  }[] = [];
  const isDesktop = !useIsMobile();

  const displayedRoutes =
    breadcrumbRoutes.length > ITEMS_TO_DISPLAY
      ? breadcrumbRoutes
          .slice(0, 1)
          .concat(breadcrumbRoutes.slice(-ITEMS_TO_DISPLAY + 1))
      : breadcrumbRoutes;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {displayedRoutes[0] !== undefined && (
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to={displayedRoutes[0].path}>
                {displayedRoutes[0].name}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
        )}
        {breadcrumbRoutes.length > ITEMS_TO_DISPLAY && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {isDesktop ? (
                <DropdownMenu open={open} onOpenChange={setOpen}>
                  <DropdownMenuTrigger
                    className="flex items-center gap-1"
                    aria-label="Toggle menu"
                  >
                    <BreadcrumbEllipsis className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    {breadcrumbRoutes
                      .slice(1, -ITEMS_TO_DISPLAY + 1)
                      .map((route, index) => (
                        <DropdownMenuItem key={index}>
                          <Link to={route.path}>{route.name}</Link>
                        </DropdownMenuItem>
                      ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Drawer open={open} onOpenChange={setOpen}>
                  <DrawerTrigger aria-label="Toggle Menu">
                    <BreadcrumbEllipsis className="h-4 w-4" />
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader className="text-left">
                      <DrawerTitle>Navigate to</DrawerTitle>
                      <DrawerDescription>
                        Select a page to navigate to.
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="grid gap-1 px-4">
                      {breadcrumbRoutes
                        .slice(1, -ITEMS_TO_DISPLAY + 1)
                        .map((route, index) => (
                          <Link
                            key={index}
                            to={route.path}
                            className="py-1 text-sm"
                          >
                            {route.name}
                          </Link>
                        ))}
                    </div>
                    <DrawerFooter className="pt-4">
                      <DrawerClose asChild>
                        <Button variant="outline">Close</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              )}
            </BreadcrumbItem>
          </>
        )}
        {displayedRoutes.slice(1).map((route, index) => (
          <Fragment key={index}>
            <BreadcrumbSeparator />
            <BreadcrumbItem key={index}>
              <BreadcrumbLink
                asChild
                className="max-w-20 truncate md:max-w-none"
              >
                <Link to={route.path}>{route.name}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
