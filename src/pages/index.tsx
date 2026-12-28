import type { NextPage } from 'next'
import Head from 'next/head'
import {Home} from '@/components/screens/Home/Home'
import React from "react";

const Index: NextPage = () => {
    return (
        <>
            <Head>
                <title>Stoodo - Home</title>
            </Head>
            <Home/>
        </>
    )
}
export default Index;