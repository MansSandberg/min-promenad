import './post.css';

type PostProps = {
    title: string;
    timestamp: Date;
    message: string;
    imageURL: string;
    steps: number;
}

export default function Post({ title, timestamp, message, imageURL, steps }: PostProps) {
    return <div className='post'>
        {timestamp.toLocaleDateString('sv-SE')} {timestamp.toLocaleTimeString('sv-SE')}
        <h2>{title}</h2>
        {message} <br />
        Antal steg: {steps} <br />
        {imageURL && (
            <a href={`/files/${imageURL}`} target='blank'>
                <img src={`/files/${imageURL}`} loading='lazy' />
            </a>
        )}

    </div>
}