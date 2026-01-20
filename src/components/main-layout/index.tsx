import React, {type JSX} from 'react';
import HeaderComponent from "@components/header";
import FooterComponent from "@components/footer";
import {Container} from "@mui/material";

interface IProps {
    metaTitle?: string;
    metaDesc?: string;
    children: React.ReactNode;
}

const MainLayout = (props: IProps): JSX.Element => {

    const {children, metaDesc, metaTitle} = props;


    return (
        <>
            <HeaderComponent metaTitle={metaTitle} metaDesc={metaDesc}/>
            <Container maxWidth={"xl"} disableGutters>
                {children}
            </Container>
            <FooterComponent/>
        </>
    );
};

export default MainLayout;