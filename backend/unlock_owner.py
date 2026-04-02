import argparse
import os

from app.core.security import hash_password
from app.database import Base, SessionLocal, engine
from app.models.owner import OwnerAuth


def main() -> int:
    parser = argparse.ArgumentParser(description="Unlock the single Owner account in the CMS database.")
    parser.add_argument("--username", help="Set/override the Owner username (Login_Username).")
    parser.add_argument("--password", help="Set/override the Owner password (plain-text; will be hashed).")
    parser.add_argument(
        "--reset-default-credentials",
        action="store_true",
        help="Reset credentials to CMS_OWNER_USERNAME/CMS_OWNER_PASSWORD (or owner/owner123).",
    )
    args = parser.parse_args()

    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        owner = db.query(OwnerAuth).first()
        if not owner:
            print("No Owner record found in owner_auth_master. Start the backend once to create it.")
            return 1

        owner.Account_Lock_Status = False
        owner.Failed_Login_Attempts = 0

        if args.reset_default_credentials:
            args.username = args.username or os.getenv("CMS_OWNER_USERNAME", "owner")
            args.password = args.password or os.getenv("CMS_OWNER_PASSWORD", "owner123")

        if args.username:
            owner.Login_Username = args.username
        if args.password:
            owner.Password_Hash = hash_password(args.password)

        db.add(owner)
        db.commit()

        print(f"Unlocked Owner account: username='{owner.Login_Username}'")
        return 0
    finally:
        db.close()


if __name__ == "__main__":
    raise SystemExit(main())

