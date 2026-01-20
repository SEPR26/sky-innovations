import type {JSX} from 'react';
import MainLayout from "@components/main-layout";
import BannerComponent from "@components/banner";
import AboutUsComponent from "@components/about-us";
import OurServiceComponent from "@components/our-service";
import OurProjectsComponent from "@components/our-project";
import OurTeamComponent from "@components/our-team";

const HomePage = (): JSX.Element => {
    return (
        <MainLayout>
            <BannerComponent/>
            <AboutUsComponent/>
            <OurServiceComponent/>
            <OurProjectsComponent/>
            <OurTeamComponent/>
        </MainLayout>
    );
};

export default HomePage;