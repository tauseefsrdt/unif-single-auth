import OnboardingDetails from "@/components/business-onboarding/OnboardingDetails"
import { Dropdown, Modal } from "antd"
import { FaSortDown } from "react-icons/fa"
import { TbBellRinging } from "react-icons/tb"
import { Link } from "react-router-dom"
import logod from "@/assets/home/Logo_new.png";
import user from "@/assets/home/user.png";
import { FaUserGear } from "react-icons/fa6"
import { IoIosSettings } from "react-icons/io"
import { MdOutlineLogout } from "react-icons/md"
import useGlobalValueStore from "@/util/hooks/ui/useGlobalValueStore"
import useUIStore from "@/util/hooks/ui/useUIStore"

const BusinessOnboardingPage = () => {
    const { loggedInPersonNumber } = useGlobalValueStore();
    const { setVisibility, isShowLogoutModal } = useUIStore();

    const handleLogout = () => {
        const userName = loggedInPersonNumber;
        if (!userName) return;
        //logoutBefore({ userName });
        setVisibility({ isShowLogoutModal: false });
    };

    const items: any = [
        {
            label: (
                <div className="cursor-pointer text-base flex items-center gap-x-2">
                    <FaUserGear size={20} className="text-blue-500" /> <span>Admin</span>
                </div>
            ),
            key: "0",
        },
        {
            label: (
                <div className="cursor-pointer text-base flex items-center gap-x-2">
                    <IoIosSettings size={20} className="text-blue-500" /> <span>Setting</span>
                </div>
            ),
            key: "1",
        },
        {
            label: (
                <div
                    className="cursor-pointer text-base text-red-500 flex items-center gap-x-2"
                    onClick={() => setVisibility({ isShowLogoutModal: true })}
                >
                    <MdOutlineLogout size={20} /> <span>Logout</span>
                </div>
            ),
            key: "2",
        },

    ];


    return (
        <>

            <header className=" bg-white shadow-md w-full">
                <div className=" custom-container flex justify-between items-center h-[92px]">
                    <div className="logo cursor-pointer">
                        <Link to="/">
                            <img src={logod} alt="Logo" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-x-6 ">
                        <div>
                            <TbBellRinging color="#1D1D1D" size={22} />
                        </div>
                        <Dropdown menu={{ items }} placement="bottom" arrow={{ pointAtCenter: true }} trigger={["click"]}>
                            <div className="cursor-pointer user flex items-center gap-x-4 text-[#1D1D1D]">
                                <a onClick={(e) => e.preventDefault()}>
                                    <img src={user} alt="" />
                                </a>
                                <div>
                                    <h3 className=" font-medium text-blue-500">{loggedInPersonNumber}</h3>
                                    <div className="flex justify-between items-start">
                                        <p className="text-sm ">Architech</p>
                                        <span>
                                            <FaSortDown size={16} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Dropdown>
                    </div>
                </div>
            </header>

            <div className="custom-container">
                <OnboardingDetails />
            </div>

            <Modal
                title="Confirm Logout"
                open={isShowLogoutModal}
                onOk={() => {
                    handleLogout();
                }}
                onCancel={() => setVisibility({ isShowLogoutModal: false })}
                okText="Yes"
                cancelText="Cancel"
                centered
            >
                <p>Are you sure you want to logout?</p>
            </Modal>

        </>
    )
}

export default BusinessOnboardingPage