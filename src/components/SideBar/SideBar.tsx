import {FC, useEffect, useState} from 'react'
import classNames from 'classnames'
import styles from "./SideBar.module.scss";
import * as React from 'react';
import Link from 'next/link';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import {IconButton} from "@/components/UI/IconButton/IconButton";
import BookmarksOutlinedIcon from '@mui/icons-material/BookmarksOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import NoteAltOutlinedIcon from '@mui/icons-material/NoteAltOutlined';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import {useSelector} from "react-redux";
import {RootState} from "../../store/store";
import {useGetAuthUserQuery} from "../../services/StoodoService";
import MenuIcon from "@mui/icons-material/Menu";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

interface SideBarProps {
    className?: string
    visible?: boolean
    setVisible:(vis:boolean) => any;
}

const menuItems = [
    { label: 'Home',       href: '/',           icon: HomeOutlinedIcon },
    { label: 'Library',    href: '/library',    icon: BookmarksOutlinedIcon,      authOnly: true },
    { label: 'Popular',    href: '/popular',    icon: LocalFireDepartmentOutlinedIcon },
    { label: 'Favourites', href: '/favourites', icon: FavoriteBorderOutlinedIcon, authOnly: true },
    { label: 'Drafts',     href: '/drafts',     icon: DescriptionOutlinedIcon,    authOnly: true },
];

export const SideBar = ({className, visible, setVisible}: SideBarProps) => {
    const isAuth = useSelector((state: RootState) => state.auth.isAuth);
    const {data: authUser} = useGetAuthUserQuery('', {skip: !isAuth});

    // the token lives in localStorage, so the server always renders the guest menu;
    // show the auth-only items only after mount, otherwise hydration doesn't match
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const rootClasses = [styles.sidebar, className]

    if (!visible)
    {
        rootClasses.push(styles.inactive)
    }

    const closeMobileSidebar = () => {
        if (window.matchMedia('(max-width: 800px)').matches) {
            setVisible(false);
        }
    };

    return (
        <>
            <div className={classNames(
                styles.mobileBlackout,
                !visible && styles.blackoutInactive
            )}
                 onClick={() => setVisible(false)}
                 aria-hidden="true"
            />
            <div className={classNames(rootClasses)}>
                <div className={styles.mobileHeader}>
                    <IconButton className={styles.burger} variant='ghost' onClick={() => setVisible(false)}>
                        <MenuIcon/>
                    </IconButton>
                    <Link className={styles.logo} href='/'>
                        STOODO
                    </Link>
                </div>
                <List className={styles.list}>
                    {menuItems
                        .filter(item => !item.authOnly || (mounted && isAuth && Boolean(authUser)))
                        .map(({label, href, icon: Icon}) => (
                            <ListItem key={href} disablePadding>
                                <Link href={href} passHref>
                                    <ListItemButton onClick={() => closeMobileSidebar()}>
                                        <ListItemIcon>
                                            <Icon/>
                                        </ListItemIcon>
                                        <ListItemText primary={label} />
                                    </ListItemButton>
                                </Link>
                            </ListItem>
                        ))}
                </List>
                <div className={styles.sidebarAbout}>
                    <p className={styles.sidebarAboutTitle}>STOODO</p>
                    <p className={styles.sidebarAboutText}>A space for ideas<br />and knowledge.</p>
                </div>
                <footer className={styles.sidebarFooter}>
                    <span className={styles.builtByLabel}>Built by</span>
                    <a
                        className={styles.builtByLink}
                        href="https://www.linkedin.com/in/aleksandra-shuianova"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Aleksandra Shuianova
                        <OpenInNewIcon aria-hidden="true" />
                    </a>
                    <div className={styles.socialLinks}>
                        <a
                            className={styles.socialLink}
                            href="https://github.com/AlexandraShuyanova"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub profile"
                            title="GitHub"
                        >
                            <GitHubIcon />
                        </a>
                        <a
                            className={styles.socialLink}
                            href="https://www.linkedin.com/in/aleksandra-shuianova"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn profile"
                            title="LinkedIn"
                        >
                            <LinkedInIcon />
                        </a>
                        <a
                            className={styles.socialLink}
                            href="mailto:alexandra.sh0202@gmail.com"
                            aria-label="Email Alexandra"
                            title="Email"
                        >
                            <EmailOutlinedIcon />
                        </a>
                    </div>
                </footer>
            </div>
        </>

    );
};
