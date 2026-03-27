import PostPreview from "../../../components/PostPreview";

export default function Home(){
    return (
        <div className="flex flex-col items-center justify-center w-full">
            <PostPreview post={{
                id:"id",
                title:"demo post",
                content: "lalalalala",
                upvotes: 20,
                downvotes: 14,
            }}></PostPreview>
        </div>
    )
}