export default function CoverBackground({ url }) {
/*
       Render the Cover background - blurred dark gradient overlay
 */

    if (!url) return null;
    return (
        <>
            <div className="bg-cover" aria-hidden="true" style={{ backgroundImage: `url(${url})` }} />
            <div className="bg-shade" aria-hidden="true" />
        </>
    );
}