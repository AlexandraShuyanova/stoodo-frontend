import type { NextPage } from 'next'
import Head from 'next/head'
import {Popular} from '@/components/screens/Popular/Popular'
import React from "react";

const Index: NextPage = () => {
    return (
        <>
            <Head>
                <title>Stoodo - Popular</title>
            </Head>
            <Popular/>
        </>
    )
}
export default Index;