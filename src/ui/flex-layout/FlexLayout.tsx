import type {ReactNode} from "react";

type FlexProps = {
    children: ReactNode
}

const FlexLayout = ({children}: FlexProps) => {
    return (
        <div className={"flex flex-col justify-center items-center"}>
            {children}
        </div>
    );
};

export default FlexLayout;