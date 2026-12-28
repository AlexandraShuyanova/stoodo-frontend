import type { NextPage } from 'next'
import Head from 'next/head'
import {Events} from '@/components/screens/Events/Events'
import React from "react";

const Index: NextPage = () => {
    return (
        <>
            <Head>
                <title>Stoodo - Events</title>
            </Head>
            <Events/>
        </>
    )
}
export default Index;