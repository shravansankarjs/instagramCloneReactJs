import { Posts } from "./Posts"
import { Stories } from "./Stories"

export const Feed = () => {
    return (
        <>
            <div className="story"><Stories /></div>
            <Posts />
        </>
    )
}