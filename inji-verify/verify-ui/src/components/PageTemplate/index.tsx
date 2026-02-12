import React from 'react';
import Navbar from "./Navbar";
import { Footer } from "./Footer";
import CheckingForInternetConnectivity from "../misc/CheckingForInternetConnectivity";
import Header from '../Home/Header';
import { Outlet } from "react-router-dom";
import { Container } from '../ui/Container';
import VerificationMethodTabs from '../Home/Header/VerificationMethodTabs';

const PageTemplate = (props: any) => {
    return (
        <div>
            <Navbar />
            <Container paddingY={true} maxWidth='lg'>
                <Header />
                <div
                    style={{
                        marginTop: '32px',
                        borderRadius: '16px',
                        boxShadow: '0px 8px 12px 0px rgba(0, 0, 0, 0.05)',
                        padding: '16px',
                        backgroundColor: 'white',
                    }}
                >
                    <VerificationMethodTabs />
                    {props.children}
                </div>
            </Container>
            <Outlet />
            <Footer />
            <CheckingForInternetConnectivity />
        </div>
    );
}

export default PageTemplate;
