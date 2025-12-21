import { POLICIES } from "../utils/constants/policies.js";

export const rolePolicyMap = {
  Admin: [POLICIES.USER_VIEW_ALL, POLICIES.USER_DELETE,
          //Quen admin
          //bang sach
          POLICIES.Sach_VIEW_ALL,
          POLICIES.Sach_VIEW_ONE,
          POLICIES.Sach_CREATE,
          POLICIES.Sach_UPDATE,
          POLICIES.Sach_DELETE,
          //bang docgia
          POLICIES.Docgia_VIEW_ALL,
          POLICIES.Docgia_VIEW_ONE,
          POLICIES.Docgia_CREATE,
          POLICIES.Docgia_UPDATE,
          POLICIES.Docgia_DELETE
  ],
  User: [POLICIES.USER_VIEW_SELF,
          //Quyen cho User
          //bang sach
          POLICIES.Sach_VIEW_ALL,
          POLICIES.Sach_VIEW_ONE,
          POLICIES.Sach_CREATE,

          //bang doc gia
          POLICIES.Docgia_CREATE,
          POLICIES.Docgia_UPDATE,
          POLICIES.Docgia_DELETE
  ],
};
