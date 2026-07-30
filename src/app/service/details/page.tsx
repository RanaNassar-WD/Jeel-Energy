"use client";

import Breadcrumb from '@/components/common/Breadcrumb'
import Image from 'next/image'
import Header6 from '@/components/header/Header6';
import Footer6 from '@/components/footer/Footer6';

const page = () => {
    return (
        <>
            <Header6 />
            <Breadcrumb title="Service Details" subtitle=" Service Breakdown Over." />

            <div className="service-details-page-wrap pt-120 mb-120" id="scroll-section">
                <div className="container">
                    <div className="row gy-md-5 gy-4">
                        <div className="col-lg-8">
                            <div className="service-details-content">
                                <h2>Steel Sheets &amp; Plates</h2>
                                <p>Urna Aenean onewaryzo eleifend vitae tellus a facilisis. Nunc posuere at augue eget porta. Inei odio tellus, dignissim fermentumara purus nec, consequat dapibus metus.Vivamus urna worlda mauris, faucibus at egestas quis, fermentum egetonav neque. Duis pharetra lectus nec risusonl pellentesque, vitae aliquet nisi dapibus. Sed volutpat mi velit, ateng maximus est eleifend accui Fusce porttitor ex arcu. Phasellus viverra lorem a nibh placerat tincidunt.bolgotai Aliquam andit rutrum elementum urna, vel fringilla tellus varius ut. Morbi non velit odio.</p>
                                <p>urna Aenean onewaryzo eleifend vitae tellus a facilisis. Nunc posuere at augue eget porta. Inei odio tellus, dignissim fermentumara purus nec, consequat dapibus metus.Vivamus urna worlda mauris, faucibus at egestas quis, fermentum egetonav neque. Duis pharetra lectus nec risusonl pellentesque, </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="service-details-img">
                                <Image width={960} height={470} src="/assets/img/innerpages/service-details-img1.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="service-details-page-wrap pt-120 mb-120" id="scroll-section">
                <div className="container">
                    <div className="row gy-md-5 gy-4">
                         <div className="col-lg-4">
                            <div className="service-details-img">
                                <Image width={960} height={470} src="/assets/img/innerpages/service-details-img1.jpg" alt="" />
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <div className="service-details-content">
                                <h2>Steel Sheets &amp; Plates</h2>
                                <p>Urna Aenean onewaryzo eleifend vitae tellus a facilisis. Nunc posuere at augue eget porta. Inei odio tellus, dignissim fermentumara purus nec, consequat dapibus metus.Vivamus urna worlda mauris, faucibus at egestas quis, fermentum egetonav neque. Duis pharetra lectus nec risusonl pellentesque, vitae aliquet nisi dapibus. Sed volutpat mi velit, ateng maximus est eleifend accui Fusce porttitor ex arcu. Phasellus viverra lorem a nibh placerat tincidunt.bolgotai Aliquam andit rutrum elementum urna, vel fringilla tellus varius ut. Morbi non velit odio.</p>
                                <p>urna Aenean onewaryzo eleifend vitae tellus a facilisis. Nunc posuere at augue eget porta. Inei odio tellus, dignissim fermentumara purus nec, consequat dapibus metus.Vivamus urna worlda mauris, faucibus at egestas quis, fermentum egetonav neque. Duis pharetra lectus nec risusonl pellentesque, </p>
                            </div>
                        </div>
                       
                    </div>
                </div>
            </div>
         
         
            <Footer6 />
        </>
    )
}

export default page
