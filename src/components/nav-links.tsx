import React from "react";
import { Button } from "./ui/button";
import { BsDiscord, BsHouse } from "react-icons/bs";
import { DropdownThemeToggle } from "./theme-toggle";
import { DropdownLanguageSelector } from "./locale-toggle";

export const NavButtons: React.FC = () => {
    return (
        <div className="flex items-center justify-end space-x-2">
            <DropdownThemeToggle />
            <DropdownLanguageSelector />
            <nav className="flex items-center space-x-3">
                <Button id="discord-invite-icon-button" data-umami-event="Topbar Discord Invite" asChild variant="outline" size="icon">
                    <a href="https://discord.gg/vlkhll">
                        <BsDiscord className="w-6 h-6" />
                    </a>
                </Button>
                <Button id="discord-invite-icon-button" data-umami-event="Topbar Discord Invite" asChild variant="outline" size="icon">
                    <a href="http://localhost:8088/auth/login">
                        <BsHouse className="w-6 h-6" />
                    </a>
                </Button>
            </nav>
        </div>
    );
};
