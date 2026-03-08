import { useState, useEffect } from "react";
import "./Fetch2.css";


//Fetch2
interface ImageType {
	id: string;
	urls: {
		small: string;
	};
	user: {
		name: string;
	};
	likes: number;
}

function App() {
	const [images, setImages] = useState<ImageType[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		const fetchImages = async () => {
			try {
				const response = await fetch(
					"https://api.unsplash.com/photos/?client_id=wS9tTa0YyuoVSzAcZL3KajLq748MwkFWtHc36-KJW5k"
				);
				const data: ImageType[] = await response.json();
				console.log("Fetched data:", data); // Log the fetched data
				setImages(data);
			} catch (error) {
				console.log("Error fetching the images:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchImages();
	}, []);

	return (
		<div className="container">
			{loading ? (
				<p>Loading images...</p>
			) : (
				<div className="flex">
					{images.map((image) => (
						<div key={image.id} className="card">
							<img className="image" src={image.urls.small} alt={image.user.name} />
							<p>{image.user.name}</p>
							<p>Likes: {image.likes}</p>
						</div>
					))}
				</div>
			)}
		</div>
	);
}

export default App;
