import styles from "./RegisterForm.module.scss"
import {Button} from "@/components/UI/Button/Button";
import {TextField} from "@/components/UI/TextField/TextField";
import React from "react";
import {RegisterRequest, useRegisterMutation} from "../../../../services/StoodoService";
import { useDispatch } from 'react-redux'
import {setCredentials} from "../../../../store/authSlice";

interface RegisterFormProps
{
    onModeChange: (mode: "login" | "register") => void;
    onSuccess: () => void;

}

export const RegisterForm = ({ onModeChange, onSuccess }: RegisterFormProps) => {

    const dispatch = useDispatch()

    const [register, { isLoading }] = useRegisterMutation()
    const [error, setError] = React.useState<string | null>(null);

    const [formState, setFormState] = React.useState<RegisterRequest>({
        email: '',
        username: '',
        password: '',
        saveSession: false,
    })

    const handleChange = ({
                              target: { name, value, checked=false },
                          }: React.ChangeEvent<HTMLInputElement>) => {
        setError(null);
        if (name=="saveSession")
            setFormState((prev) => ({ ...prev, [name]: checked }))
        else
            setFormState((prev) => ({ ...prev, [name]: value }))
    }

    const handleRegister = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isLoading) {
            return
        }

        setError(null);
        try {
            const user = await register(formState).unwrap();
            dispatch(setCredentials(user));
            onSuccess();


        } catch (err: any) {
            setError(err?.data?.error || "Something went wrong");
            dispatch(setCredentials({access_token:null}));
        }
    }

    return (
        <form className={styles.form} onSubmit={handleRegister}>
            <div className={styles.heading}>
                <h1>Create your account</h1>
                <p>Join Stoodo and start sharing your ideas.</p>
            </div>
            {error && <p role="alert" className={styles.error}>{error}</p>}
            <div className={styles.fields}>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="register-email">Email</label>
                    <TextField id="register-email" className={styles.input} name="email" onChange={handleChange}
                               type="email" placeholder="you@example.com" />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="register-password">Password</label>
                    <TextField id="register-password" className={styles.input} name="password" onChange={handleChange}
                               type="password" placeholder="Create a password" />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="register-username">Username</label>
                    <TextField id="register-username" className={styles.input} name="username" onChange={handleChange}
                               type="text" placeholder="e.g. alexandra" />
                    <p className={styles.fieldHint}>This is how other people will see you on Stoodo.</p>
                </div>
            </div>
            <div className={styles.checkbox}>
                <input
                    type='checkbox'
                    id='saveSession'
                    name='saveSession'
                    onChange={handleChange}
                />
                <label htmlFor="saveSession">Keep me signed in</label>
            </div>
            <Button className={styles.btn} variant='primary' size='small' type="submit" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Sign up"}
            </Button>
            <p className={styles.switchMode}>Already have an account?{" "}
                <button type="button" onClick={() => onModeChange("login")}>Sign in</button>
            </p>
        </form>
    )}
