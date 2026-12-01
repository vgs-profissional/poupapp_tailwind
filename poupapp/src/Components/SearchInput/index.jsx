import { IconSearch } from "../Icons"

export const SearchInput = ({ ...props }) => {
    return (
        <div className="flex items-center gap-4 bg-neutral-header rounded-lg py-3 px-4 ">
            <IconSearch />
            <input {...props} placeholder="Procure seu dinheiro..." type="text" className="w-full text-neutral-text text-[20px] leading-[125%]"/>
        </div>
    )
}