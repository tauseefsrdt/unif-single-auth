import { FC } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { redirectToLogin } from "../auth/auth-store";
import { useLogoutuserBefore, useUserDetails, useUserLogoutAfter } from "../services/modules/user.service";
import useUIStore from "../util/hooks/ui/useUIStore";
import logout from "@/assets/home/Group.png";
import clouds from "@/assets/home/clouds.png";
import logod from "@/assets/home/Logo_new.png";
import { Modal } from "antd";


interface typeForHeader {
  userResponse: any;
}

const Header: FC<typeForHeader> = ({ userResponse }) => {
  const navigate = useNavigate();

  const { mutate: logoutBefore } = useLogoutuserBefore();
  const { mutate: logoutAfter } = useUserLogoutAfter();
  const { setVisibility, toggleVisibility, isShowLogoutModal } = useUIStore();


  const displayName = userResponse?.fullName
    ? `Hello ${userResponse.fullName}`
    : "Hello Demo User";

  // if (isFetching) {
  //   displayName = <span>Loading…</span>;
  // } else if (userResponse?.fullName) {
  //   displayName = `Hello ${userResponse.fullName}`;
  // } else {
  //   displayName = "Demo";
  // }

  const handleLogout = () => {
    const userName = userResponse?.userName;
    if (!userName) return;
    logoutBefore({ userName });
    setVisibility({ isShowLogoutModal: false });
  };

  console.log("isShowLogoutModal", isShowLogoutModal)

  return (
    <header
      className="header-container bg-custom-gradient-header"
    >
      <div className="header-container-items z-50">
        <h1 className="leading-[1.6] font-inter">
          <span className="font-[300] 
                max-[800px] text-[21px] sm:text-[21px] md:text-[36px] lg:text-[30px] block text-left">
            {displayName}
          </span>
          <span className="font-[300] block text-[24px] text-left font-jost">UI-UX Designer</span>
        </h1>
      </div>
      <div className="header-container-items">
        <p className="text-left font-medium [text-shadow:0_3px_5px_#2e2c2c8f] text-[20px] lg:text-[30px] font-jost">

          <span className="text-[rgba(255,186,0,1)]">"Power up</span> Your
          <span style={{ borderBottom: "1px solid #000" }}></span>
          day,
          <br />
          your Tools are{" "}
          <span className="text-[rgba(255,186,0,1)]">One Click away"</span>
        </p>
        <div className="border-b border-white w-[68%] relative top-[12px] hidden md:block lg:block">
          <span className="absolute w-[10px] h-[10px] bg-white rounded-full top-[-4px] right-0"></span>
        </div>
      </div>
      <div className="header-container-items leading-[1.6] relative z-[50]">
        <button
          className="flex text-[18px] items-center justify-end w-full gap-[18px] cursor-pointer"
          onClick={() => setVisibility({ isShowLogoutModal: true })}
        >
          <img className="w-[24px]" src={logout} alt="img" />
          Logout
        </button>

        <div className="flex w-full justify-end">
          <p className="text-[15px] lg:text-[18px] font-jost">
            Last Active<span className="font-extralight"> 21 Apr, 11:30 PM</span>
          </p>
        </div>
      </div>

      <Modal
        title="Confirm Logout"
        open={isShowLogoutModal}
        onOk={handleLogout}
        onCancel={() => setVisibility({ isShowLogoutModal: false })}
        okText="Yes"
        cancelText="Cancel"
        centered
        zIndex={1000}
      >
        <p>Are you sure you want to logout?</p>
      </Modal>


      {/* <div className="header-container-items leading-[1.6]">
        <button
          className="flex text-[18px] items-center justify-end w-full gap-[18px]"
          onClick={() => setVisibility({ isShowLogoutModal: true })}
        >
          <img className="w-[24px]" src={logout} alt="img" />
          Logout
        </button>

        <div className="flex w-full justify-end">
          <p className="text-[15px] lg:text-[18px] font-jost">Last Active<span className="font-extralight"> 21 Apr, 11:30 PM</span></p>
        </div>
      </div> */}

      <div className="flex w-full flex-wrap lg:flex-wrap justify-between text-[#fff] mt-[0] lg:mt-[2.5rem]">
        <div className="flex items-center flex-wrap lg:flex-nowrap justify-start text-[18px] gap-[18px] leading-[1.6]">
          <div className="flex text-[24px] items-center gap-[8px]">
            <img className="w-[60px] sm:w-[25px] md:w-[25px] lg:w-[60px]" src={clouds} alt="img" />
            <span>40°C</span>
          </div>
          <div className="flex text-[18px] font-[600] items-center justify-end gap-[8px]">
            <span>|</span>
            <span>Monday, 21 Apr  , Lucknow</span>
          </div>
        </div>


        <div className="header-container-items items-end">
          <h1 className="leading-[1.6]">
            <span className="font-normal block text-left w-[124px]">
              <img className="w-full" src={logod} alt="img" />
            </span>
          </h1>
        </div>

      </div>


    </header>

  );
};

export default Header;
