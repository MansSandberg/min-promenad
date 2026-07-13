export type checkpoint = {
    id: number;
    timestamp: Date;
    lat: number;
    long: number;
    title: string;
    message: string;
    image_name: string;
    steps: number;
}