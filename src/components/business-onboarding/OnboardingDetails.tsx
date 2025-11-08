import { FC } from 'react'
import { Tabs, TabsProps } from "antd";
import ClientDetailsTab from './tabs/ClientDetailsTab';
import ModuleSelectionTab from './tabs/ModuleSelectionTab';

const OnboardingDetails: FC = () => {
    const items: TabsProps["items"] = [
        {
            key: "1",
            label: "Client Details",
            children: <ClientDetailsTab />,
        },
        {
            key: "2",
            label: "Module Selection",
            children: <ModuleSelectionTab />,
        },
    ];

    return (
        <div className="my-4">
            <div className="card mb-4">
                <h3 className="text-blue font-semibold text-base">Business Onboarding</h3>
            </div>
            <div className="card">
                <Tabs
                    // @ts-ignore
                    defaultActiveKey={"1"}
                    // onChange={handleTabChange}
                    items={items}
                    className="
              [&_.ant-tabs-nav::before]:!border-none
              [&_.ant-tabs-tab]:!px-4
              [&_.ant-tabs-tab]:!py-1
              [&_.ant-tabs-tab]:!rounded-md
              [&_.ant-tabs-tab:hover_.ant-tabs-tab-btn]:text-blue-700
              [&_.ant-tabs-tab.ant-tabs-tab-active_.ant-tabs-tab-btn]:text-black
              [&_.ant-tabs-tab.ant-tabs-tab-active_.ant-tabs-tab-btn]:shadow-none
            "
                />
            </div>

        </div>
    )
}

export default OnboardingDetails


