import * as motion from 'motion/react-client'
import { Button, ButtonProps } from './Button'
import { HTMLMotionProps } from 'motion/react'

interface AnimationButtonProps extends ButtonProps {
    motionProps?: HTMLMotionProps<"div">
}

const AnimationButton = ({ children, motionProps, ...buttonProps }: AnimationButtonProps) => {
    return (
        <motion.div
            whileTap={!buttonProps.disabled ? { scale: 0.95 } : undefined}
            className={buttonProps.className}
            {...motionProps}
        >
            <Button {...buttonProps}>
                {children}
            </Button>
        </motion.div>
    )
}

export default AnimationButton