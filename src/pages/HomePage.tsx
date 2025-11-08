import React from 'react'
import SearchLocation from '../components/home/SearchProducts'
import ApplicationCards from '../components/home/ApplicationCards'
import AnnoucementBox from '../components/home/AnnoucementBox'
import Header from '@/components/Header'
import useGlobalValueStore from '@/util/hooks/ui/useGlobalValueStore'
import TickerBanner from '@/components/home/TickerBanner'

const HomePage: React.FC = () => {
  const { loggedInPersonNumber, loggedInUserDetails } = useGlobalValueStore();

  return (
    <>
      <Header userResponse={loggedInUserDetails} />
      <TickerBanner />
      <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row p-0 sm:p-4 md:p-4 lg:p-4">
        <div className="flex-grow flex-shrink-0 basis-[100%] sm:basis-[70%] md:basis-[70%] lg:basis-[70%]">

          <ApplicationCards />
        </div>
        <div className="flex-grow flex-shrink-0 basis-[100%] sm:basis-[30%] md:basis-[30%] lg:basis-[30%] p-[2%]">
          <AnnoucementBox />
        </div>
      </div>
    </>
  )
}

export default HomePage
