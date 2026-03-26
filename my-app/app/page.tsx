import ButtomLogin from '@/app/components/atoms/Buttons/Login';
import ButtomPrincipal from '@/app/components/atoms/Buttons/Principal';
import ButtomNavTitle from '@/app/components/atoms/NavTitle';
import Navtitle from './components/atoms/NavTitle';
import Menu from './components/molecules/Menu';
import Navbar from '@/app/components/organism/Navbar';
import MobileNavBar from '@/app/components/organism/MobileNav';
import HeroText from '@/app/components/molecules/HeroText';
import Hero from '@/app/components/organism/Hero';
import Layout from '@/app/components/molecules/Layout';
import Title from '@/app/components/atoms/Title';
import Feature from '@/app/components/molecules/Feature'
import FeatureGroup from '@/app/components/organism/FeaturesGroup'
import Price from '@/app/components/organism/Price/price.component'
export default function Home() {
  return (
    <div className=" justify-center bg-primary">
      {/* <ButtomLogin/> */}
      {/* <ButtomPrincipal/>
      <ButtomPrincipal text='Try WhiteSpace Free'/>
      <ButtomPrincipal text='Get Started'/>
      <ButtomPrincipal text='Try it now'/>
      <ButtomPrincipal text='Let´s Go'/>
      <ButtomPrincipal text='Try Taskey'/>       */}
      {/* <Navtitle text='Products'/> */}
      {/* <Menu/> */}
      {/* <Navbar/> */}
      {/* <MobileNavBar/> */}
      {/* <HeroText/> */}
      <Hero/>
      <div>
        <Layout>
          <Title/>
        </Layout>
        <Layout>
          <Feature
            firstWord='Work'
            secondWord='Together'
            text='Images, Videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.'
            button='Get Started'
          />
        </Layout>
        <Layout>
          <FeatureGroup
            firstWord='Plan'
            secondWord='Your Work'
            text='Images, Videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.'
            button='Get Started'
            orientation={false}
          />
        </Layout>
                <Layout>
          <FeatureGroup
            firstWord='Plan'
            secondWord='Your Work'
            text='Images, Videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.'
            button='Get Started'
            orientation={true}
          />
        </Layout>
      </div>
      <Layout>
        <Price/>
      </Layout>
    </div>
  );
}
