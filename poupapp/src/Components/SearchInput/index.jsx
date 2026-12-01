import { IconSearch } from "../Icons"

export const SearchInput = ({ ...props }) => {
    return (
        <div>
            <IconSearch />
            <input {...props} type="text" />
        </div>
    )
}