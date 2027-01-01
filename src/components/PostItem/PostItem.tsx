import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import DeleteIcon from '@mui/icons-material/Delete';
import styles from './PostItem.module.scss';
import { IPost } from "@/types/IPost";
import {FC, useState} from "react";
import { useSelector } from "react-redux";
import {
    useGetAuthUserQuery,
    useGetPostStatByIdQuery,
    useGetUserPostInteractionQuery,
    useDeletePostMutation
} from "../../services/StoodoService";
import { useRouter } from "next/router";
import { RootState } from "../../store/store";
import {Button} from "@/components/UI/Button/Button";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import {openAuthModal} from "../../store/authModalSlice";

interface PostItemProps {
    item: IPost;
}

export const PostItem = ({ item } : PostItemProps) => {
    const { id, title, slug, images, owner, posts_content, created_at } = item;

    const { data: postStat } = useGetPostStatByIdQuery(id, { skip: !id });

    const router = useRouter();
    const isAuth = useSelector((state: RootState) => state.auth.isAuth);

    const { data: authUser } = useGetAuthUserQuery('', { skip: !isAuth });
    const isAdmin = authUser?.role === 'ADMIN';

    const { data: interaction } = useGetUserPostInteractionQuery(id, { skip: !id || !isAuth });

    const content = posts_content?.find((post) => post.is_current_version) ?? posts_content?.[0];
    const text = content?.text
        ? content.text.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, 180)
        : '';

    const [deletePost] = useDeletePostMutation();

    const userName = owner ? `${owner.username}` : 'Unknown author';
    const authorInitial = owner?.username?.[0] ?? 'R';

    const [isPostMenuOpen, setIsPostMenuOpen] = useState(false);

    const handleOpenPost = () => {
        router.push(`/posts/${slug}`);
    };

    const handleMenuClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        setIsPostMenuOpen(prev => !prev);
    };

    const handleDeletePost = async (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        event.stopPropagation();

        try {
            await deletePost(id).unwrap();
            setIsPostMenuOpen(false);
        } catch (error) {
            console.error('Could not delete post:', error);
        }
    };

    const formatTimeAgo = (value: string | null) => {
        if (!value) return '';

        const created = new Date(value);
        if (Number.isNaN(created.getTime())) return '';

        const diffMs = Date.now() - created.getTime();
        const diffMin = Math.floor(diffMs / 60000);
        const diffHour = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHour / 24);

        if (diffMin < 1) return 'just now';
        if (diffMin < 60) return `${diffMin}m ago`;
        if (diffHour < 24) return `${diffHour}h ago`;
        if (diffDay < 7) return `${diffDay}d ago`;
        return created.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    return (
        <div className={styles.post} onClick={handleOpenPost} role="button" tabIndex={0}>
            <div className={styles.headerRow}>
                <div className={styles.authorBlock}>
                    <Avatar className={styles.avatar}>{authorInitial}</Avatar>
                    <div className={styles.authorMeta}>
                        <div className={styles.authorName}>{userName}</div>
                        <div className={styles.time}>{formatTimeAgo(created_at)}</div>
                    </div>
                </div>
                <IconButton className={styles.moreBtn} aria-label="Post actions"
                            onClick={handleMenuClick}>
                    <MoreVertIcon />
                </IconButton>
                {isAdmin && isPostMenuOpen && (
                    <div className={styles.menu} onClick={(event) => event.stopPropagation()}>
                        <Button
                            className={styles.deleteAction}
                            onClick={handleDeletePost}
                        >
                            <DeleteIcon className={styles.deleteIcon} fontSize="small" />
                            Delete post
                        </Button>
                    </div>
                )}
            </div>
            <div className={styles.body}>
                <div className={styles.content}>
                    <h3 className={styles.title}>{title}</h3>
                    {text && <p className={styles.text}>{text}</p>}
                </div>

                {images?.url && (
                    <img className={styles.postImage} src={images.url} alt={title} />
                )}
            </div>

            <div className={styles.footer}>
                <div className={styles.stats}>
                    <span className={styles.statItem} title="Likes">
                        <FavoriteIcon />
                        <span>{postStat?.likes_count ?? 0}</span>
                    </span>
                    <span className={styles.statItem} title="Comments">
                        <ChatBubbleIcon />
                        <span>0</span>
                    </span>
                </div>

            </div>
        </div>
    );
};
