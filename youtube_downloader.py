import sys
from pytubefix import YouTube

def download_video(url):
    """
    Télécharge une vidéo YouTube depuis une URL.
    """
    try:
        print("Connexion à YouTube...")
        yt = YouTube(url)

        print(f"Titre de la vidéo : {yt.title}")
        print("Recherche de la meilleure résolution disponible...")

        # Sélectionne le flux avec la plus haute résolution (vidéo + audio)
        stream = yt.streams.get_highest_resolution()

        if stream:
            print(f"Téléchargement en cours ({stream.resolution}, {stream.mime_type})...")
            stream.download()
            print("Téléchargement terminé avec succès !")
            print(f"La vidéo a été sauvegardée sous le nom : '{yt.title}.mp4'")
        else:
            print("Aucun flux vidéo avec audio n'a été trouvé.")

    except Exception as e:
        print(f"Une erreur est survenue : {e}")

if __name__ == "__main__":
    # On s'assure qu'une URL est bien passée en argument
    if len(sys.argv) > 1:
        video_url = sys.argv[1]
        download_video(video_url)
    else:
        print("Veuillez fournir une URL YouTube en argument.")
        print("Exemple : python youtube_downloader.py \"URL_DE_LA_VIDEO\"")