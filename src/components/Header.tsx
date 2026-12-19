"use client";

import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";

import { Fade, Icon, Flex, Line, Row, ToggleButton } from "@once-ui-system/core";

import { routes, display, person, about, blog, work, gallery, locale, ui } from "@/resources";
import type { IconName } from "@/resources/icons";
import type { SearchEntry } from "@/utils/searchIndex";
import { CommandPalette } from "./search";
import { ThemeToggle } from "./ThemeToggle";
import { useChromeVisibility } from "./useChromeVisibility";
import styles from "./Header.module.scss";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

// Pages in the menu, in order. A page shows when its route is enabled in
// src/resources/once-ui.config.ts; add a page here to give it a menu item.
const navItems: { href: keyof typeof routes; icon: IconName; label: string }[] = [
  { href: "/about", icon: "person", label: about.label },
  { href: "/work", icon: "grid", label: work.label },
  { href: "/blog", icon: "book", label: blog.label },
  { href: "/gallery", icon: "gallery", label: gallery.label },
];

// The English site lives at /, the French one at /fr (a separate static build with basePath /fr).
// usePathname() leaves the basePath out, so the same path works on both sides. A plain <a> is used
// so Next does not prefix the link with this build's basePath.
const LanguageSwitch = ({ pathname, compact }: { pathname: string; compact?: boolean }) => {
  const target = locale === "fr" ? pathname || "/" : `/fr${pathname === "/" ? "/" : pathname}`;
  return (
    <a
      href={target}
      hrefLang={locale === "fr" ? "en" : "fr"}
      aria-label={ui.switchLanguageAria}
      className={compact ? styles.languageCompact : styles.language}
    >
      <Icon name="language" size="xs" />
      <span>{compact ? (locale === "fr" ? "EN" : "FR") : ui.switchLanguage}</span>
    </a>
  );
};

type HeaderProps = {
  /** Posts and projects for the command palette. Leave it out to hide the palette. */
  searchEntries?: SearchEntry[];
};

export const Header = ({ searchEntries }: HeaderProps) => {
  const pathname = usePathname() ?? "";
  useChromeVisibility(display.hideHeaderOnScroll);

  return (
    <>
      <Fade
        className={styles.fade}
        s={{ hide: true }}
        fillWidth
        position="fixed"
        height="80"
        zIndex={9}
      />
      <Fade
        className={styles.fade}
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row paddingLeft="12" fillWidth vertical="center" textVariant="body-default-s">
          {display.location && <Row s={{ hide: true }}>{person.location}</Row>}
        </Row>
        <Row fillWidth horizontal="center">
          <Row
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row gap="4" vertical="center" textVariant="body-default-s" suppressHydrationWarning>
              {routes["/"] && (
                <ToggleButton
                  prefixIcon="home"
                  href="/"
                  aria-label="Home"
                  selected={pathname === "/"}
                />
              )}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              {navItems.map(
                (item) =>
                  routes[item.href] && (
                    <Fragment key={item.href}>
                      <Row s={{ hide: true }}>
                        <ToggleButton
                          prefixIcon={item.icon}
                          href={item.href}
                          label={item.label}
                          selected={pathname.startsWith(item.href)}
                        />
                      </Row>
                      <Row hide s={{ hide: false }}>
                        <ToggleButton
                          prefixIcon={item.icon}
                          href={item.href}
                          aria-label={item.label}
                          selected={pathname.startsWith(item.href)}
                        />
                      </Row>
                    </Fragment>
                  ),
              )}
              {searchEntries && (
                <>
                  <Line background="neutral-alpha-medium" vert maxHeight="24" />
                  <CommandPalette entries={searchEntries} />
                </>
              )}
              {display.themeSwitcher && (
                <>
                  <Line background="neutral-alpha-medium" vert maxHeight="24" />
                  <ThemeToggle />
                </>
              )}
              <Row hide s={{ hide: false }} vertical="center" gap="4">
                <Line background="neutral-alpha-medium" vert maxHeight="24" />
                <LanguageSwitch pathname={pathname} compact />
              </Row>
            </Row>
          </Row>
        </Row>
        <Flex fillWidth horizontal="end" vertical="center">
          <Flex
            paddingRight="12"
            horizontal="end"
            vertical="center"
            textVariant="body-default-s"
            gap="20"
          >
            <Flex s={{ hide: true }}>
              {display.time && <TimeDisplay timeZone={person.location} />}
            </Flex>
            <Flex s={{ hide: true }}>
              <LanguageSwitch pathname={pathname} />
            </Flex>
          </Flex>
        </Flex>
      </Row>
    </>
  );
};
