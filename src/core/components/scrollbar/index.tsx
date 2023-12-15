import {FC, ReactNode} from 'react';
import PropTypes from 'prop-types';
import {Scrollbars} from 'react-custom-scrollbars-2';
import {ScrollbarContainer} from "@/core/styled";

interface ScrollbarProps {
  // className?: string;
  children?: ReactNode;
}

const Scrollbar: FC<ScrollbarProps> = ({children, ...props}) => {
  
  return (
    <Scrollbars
      autoHide
      renderThumbVertical={() => {
        return (
          <ScrollbarContainer/>
        );
      }}
      {...props}
    >
      {children}
    </Scrollbars>
  );
};

Scrollbar.propTypes = {
  children: PropTypes.node,
  // className: PropTypes.string
};

export default Scrollbar;
